const db = require("./DBcon");

async function getAllCourses() {
    const [rows] = await db.execute("SELECT * FROM courses");
    return rows;
}

async function getCourseById(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE course_id = ?",
        [courseId]
    );
    return rows[0] || null;
}

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    const [result] = await db.execute(
        `INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours)
         VALUES (?, ?, ?, ?, ?)`,
        [courseName, description, startDate, endDate, totalPlannedHours]
    );
    return result.insertId;
}

async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    const [result] = await db.execute(
        `UPDATE courses
         SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ?
         WHERE course_id = ?`,
        [courseName, description, startDate, endDate, totalPlannedHours, courseId]
    );
    return result.affectedRows;
}

async function updateCourseStatus(courseId, status) {
    const [result] = await db.execute(
        "UPDATE courses SET status = ? WHERE course_id = ?",
        [status, courseId]
    );
    return result.affectedRows;
}

async function deleteCourse(courseId) {
    const [result] = await db.execute(
        "DELETE FROM courses WHERE course_id = ?",
        [courseId]
    );
    return result.affectedRows;
}

async function getCoursesByStatus(status) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE status = ?",
        [status]
    );
    return rows;
}

module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus
};
