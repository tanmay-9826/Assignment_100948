const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true
})

async function getAllUsers() {
    try {
        const [row] = await db.execute("SELECT * FROM courses")
        console.log(row)
    }catch(err){
        console.log("ERROR: ",err)
        console.log("__________________________________________________________")
    }
}

async function getCourseById(CourseId){
    try {
        const [row] = await db.execute("SELECT * FROM Courses where course_id = ?",[CourseId])
        console.log(row)
    }catch(err){
        console.log("ERROR: ",err)
    }
}

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const [result] = await db.execute(
            `INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours)
             VALUES (?, ?, ?, ?, ?)`,
            [courseName, description, startDate, endDate, totalPlannedHours]
        );
        console.log("Course Created. ID:", result.insertId);
        return result.insertId;
    } catch (err) {
        console.log("ERROR: ", err);
        console.log("__________________________________________________________");
    }
}

async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const [result] = await db.execute(
            `UPDATE courses
             SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ?
             WHERE course_id = ?`,
            [courseName, description, startDate, endDate, totalPlannedHours, courseId]
        );
        console.log("Course Updated. Affected rows:", result.affectedRows);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR: ", err);
        console.log("__________________________________________________________");
    }
}

async function updateCourseStatus(courseId, status) {
    try {
        const [result] = await db.execute(
            `UPDATE courses
             SET status = ?
             WHERE course_id = ?`,
            [status, courseId]
        );
        console.log("Course Status Updated. Affected rows:", result.affectedRows);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR: ", err);
        console.log("__________________________________________________________");
    }
}

async function deleteCourse(courseId) {
    try {
        const [result] = await db.execute(
            `DELETE FROM courses
             WHERE course_id = ?`,
            [courseId]
        );
        console.log("Course Deleted. Affected rows:", result.affectedRows);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR: ", err);
        console.log("__________________________________________________________");
    }
}

async function getCoursesByStatus(status) {
    try {
        const [rows] = await db.execute(
            `SELECT * FROM courses
             WHERE status = ?`,
            [status]
        );
        console.log("Courses:", rows);
        return rows;
    } catch (err) {
        console.log("ERROR: ", err);
        console.log("__________________________________________________________");
    }
}

async function main() {
    try {
        console.log("--- 1. Get All Courses ---");
        await getAllUsers(); 

        console.log("\n--- 2. Create Course ---");
        const newCourseId = await createCourse(
            "Full Stack MERN",
            "Learn MongoDB, Express, React, and Node.js",
            "2026-12-25",
            "2027-03-25",
            120
        );
        console.log("Returned New Course ID:", newCourseId);

        if (newCourseId) {
            console.log("\n--- 3. Get Course By ID ---");
            await getCourseById(newCourseId);

            console.log("\n--- 4. Update Course Details ---");
            const updatedRows = await updateCourse(
                newCourseId,
                "Advanced Full Stack MERN",
                "Updated syllabus with TypeScript and Next.js",
                "2027-01-01",
                "2027-04-01",
                150
            );
            console.log("Returned Updated Rows:", updatedRows);

            console.log("\n--- 5. Update Course Status ---");
            const statusRows = await updateCourseStatus(newCourseId, "Active");
            console.log("Returned Status Updated Rows:", statusRows);

            console.log("\n--- 6. Get Courses By Status ---");
            const activeCourses = await getCoursesByStatus("Active");
            console.log("Returned Active Courses Count:", activeCourses?.length || 0);

            console.log("\n--- 7. Delete Course ---");
            const deletedRows = await deleteCourse(newCourseId);
            console.log("Returned Deleted Rows:", deletedRows);
        }
    } catch (err) {
        console.log("MAIN ERROR:", err);
    } finally {
        await db.end();
    }
}

main();