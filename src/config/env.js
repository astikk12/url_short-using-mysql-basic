import dotenv from "dotenv"
dotenv.config();

const required_env=["DATABASE_HOST","DATABASE_USER","DATABASE_NAME","PASSWORD"]

required_env.forEach((variable)=>{
  if(!process.env[variable]){
    throw new Error(`missing variable${variable}`)
   
  }

})
const database={
  host:process.env.DATABASE_HOST,
  user:process.env.DATABASE_USER,
  database:process.env.DATABASE_NAME,
 password:process.env.PASSWORD
}
export default  database