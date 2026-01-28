import mysql from "mysql2/promise"
import dotenv from 'dotenv'
dotenv.config()
export async function connect() {
    console.log(process.env.MYSQL_HOST)
    try {
        const connecting = await mysql.createConnection({
            host: "db",
            user: process.env.MYSQL_USER,
            database: process.env.MYSQL_DATABASE,
            password: process.env.MYSQL_ROOT_PASSWORD,
            port: process.env.MYSQL_PORT
        })
        console.log("connecter data")
        return connecting
    } catch (e) {
        console.error('ERROR TRY:', JSON.stringify(e, null, 2));
    }

}