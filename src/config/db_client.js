import mysql from"mysql2/promise";
import database from "./env.js"
const connectdb=async()=>{
  try {
   const db=await mysql.createConnection({
  host:database.host,
  user:database.user,
  database:database.database,
  password:database.password
});
console.log("database connected sucessfully");
await db.execute("CREATE TABLE IF NOT EXISTS short_links(id INT AUTO_INCREMENT PRIMARY KEY,short_code VARCHAR (50) NOT NULL UNIQUE,url VARCHAR(255) NOT NULL,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)");

return db;
  } catch (error) {
    console.log("issue in dbclient",error)
  }

}

export default connectdb