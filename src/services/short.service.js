import connectdb  from "../config/db_client.js";

let db;
const getdb=async()=>{
  if(!db){
    db= await connectdb()
  }
  return db
}
export  const loadlink=async()=>{
  const db=await getdb();
  const [rows]=await db.execute("SELECT * FROM short_links")
  return rows
}

export const posted=async(url,short)=>{
    const db=await getdb();
  const [rows]=await db.execute("INSERT INTO short_links(url,short_code) value(?,?)",[url,short]);
  return rows
}

export const getshorturl=async (short)=>{
  const db=await getdb()
const [rows]=await db.execute("select * from short_links where short_code=?",[short])

  return rows[0]

}
