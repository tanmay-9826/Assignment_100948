const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

// create mysql connection pool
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
        const [row] = await db.execute("SELECT * FROM users")
        console.log(row)
    }catch(err){
        console.log("ERROR: ",err)
        console.log("__________________________________________________________")
    }
}

async function getUserById(userId){
    try {
        const [row] = await db.execute("SELECT * FROM users where id = ?",[userId])
        console.log(row)
    }catch(err){
        console.log("ERROR: ",err)
    }
}

async function getUserByEmail(email){
    try {
        const [row] = await db.execute("SELECT * FROM users where email = ?",[email])
        console.log(row)
    }catch(err){
        console.log("ERROR: ",err)
    }
}

async function createUser(first_name, last_name, email, phone,city,role, department_id){
    try {
        const res = await db.execute("insert into users(first_name, last_name, email, phone,city,role, department_id) values(?,?,?,?,?,?,?)",[first_name, last_name, email, phone,city,role, department_id])
        console.log("user added",res)
    }catch(err){
        console.log("ERROR: ",err)
    }
}

async function updateUser(userId, name, phone, role){
    try {
        const res = await db.execute("update users set first_name = ?, phone = ? , role = ? where id = ?",[name, phone,role, userId])
        console.log("user updated: ",res)
    }catch(err){
        console.log("ERROR: ",err)
    }
}

async function deleteUser(userId){
    try {
        const row = await db.execute("delete from users where id = ?",[userId])
        console.log(row)
    }catch(err){
        console.log("ERROR: ",err)
    }
}
//console.log(getAllUsers())
//console.log(getUserById(10))
//console.log(getUserById("rahul@example.com"))
//console.log(createUser('junaid', 'jamadar', 'junaid@gmail.com', 8767564534, 'Ichalkaranji', 'STAFF', 1))
//console.log(updateUser(10, "gous", 8577656687, 'STAFF'))
deleteUser(11)
