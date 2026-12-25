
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

async function getAllModules() {
    try {
        const [rows] = await db.execute("SELECT * FROM modules");
        console.log("All Modules:", rows);
        return rows;
    } catch (err) {
        console.log("ERROR: ", err);
        console.log("__________________________________________________________");
    }
}

async function getModuleById(moduleId) {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM modules WHERE module_id = ?",
            [moduleId]
        );
        const module = rows.length > 0 ? rows[0] : null;
        console.log("Module:", module);
        return module;
    } catch (err) {
        console.log("ERROR: ", err);
        console.log("__________________________________________________________");
    }
}

async function getModulesByCourse(courseId) {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM modules WHERE course_id = ?",
            [courseId]
        );
        console.log(`Modules for Course ID ${courseId}:`, rows);
        return rows;
    } catch (err) {
        console.log("ERROR: ", err);
        console.log("__________________________________________________________");
    }
}

async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const [result] = await db.execute(
            `INSERT INTO modules (course_id, module_name, description, planned_hours)
             VALUES (?, ?, ?, ?)`,
            [courseId, moduleName, description, plannedHours]
        );
        console.log("Module Created. ID:", result.insertId);
        return result.insertId;
    } catch (err) {
        console.log("ERROR: ", err);
        console.log("__________________________________________________________");
    }
}

// 5. Update module details
async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const [result] = await db.execute(
            `UPDATE modules
             SET module_name = ?, description = ?, planned_hours = ?
             WHERE module_id = ?`,
            [moduleName, description, plannedHours, moduleId]
        );
        console.log("Module Updated. Affected rows:", result.affectedRows);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR: ", err);
        console.log("__________________________________________________________");
    }
}

// 6. Update module status ('Pending', 'In Progress', 'Completed')
async function updateModuleStatus(moduleId, status) {
    try {
        const [result] = await db.execute(
            `UPDATE modules
             SET status = ?
             WHERE module_id = ?`,
            [status, moduleId]
        );
        console.log("Module Status Updated. Affected rows:", result.affectedRows);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR: ", err);
        console.log("__________________________________________________________");
    }
}

// 7. Delete a module by ID
async function deleteModule(moduleId) {
    try {
        const [result] = await db.execute(
            "DELETE FROM modules WHERE module_id = ?",
            [moduleId]
        );
        console.log("Module Deleted. Affected rows:", result.affectedRows);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR: ", err);
        console.log("__________________________________________________________");
    }
}


async function main() {
    try {
        console.log("--- 1. Get All Modules ---");
        const allModules = await getAllModules();
        console.log("Total Modules Count:", allModules?.length || 0);

        console.log("\n--- 2. Get Modules By Course (courseId = 1) ---");
        const courseModules = await getModulesByCourse(1);
        console.log("Course 1 Modules Count:", courseModules?.length || 0);

        console.log("\n--- 3. Create Module ---");
        const newModuleId = await createModule(
            1,
            "REST API Testing with Postman",
            "Testing CRUD endpoints, headers, and environment variables.",
            10
        );
        console.log("Returned New Module ID:", newModuleId);

        if (newModuleId) {
            console.log("\n--- 4. Get Module By ID ---");
            await getModuleById(newModuleId);

            console.log("\n--- 5. Update Module Details ---");
            const updatedRows = await updateModule(
                newModuleId,
                "API Testing with Postman & Thunder Client",
                "Updated to include automated test scripts and collections.",
                12
            );
            console.log("Returned Updated Rows:", updatedRows);

            console.log("\n--- 6. Update Module Status ---");
            const statusRows = await updateModuleStatus(newModuleId, "In Progress");
            console.log("Returned Status Updated Rows:", statusRows);

            console.log("\n--- 7. Delete Module ---");
            const deletedRows = await deleteModule(newModuleId);
            console.log("Returned Deleted Rows:", deletedRows);
        }
    } catch (err) {
        console.log("MAIN ERROR:", err);
    } finally {
        await db.end();
    }
}

main();