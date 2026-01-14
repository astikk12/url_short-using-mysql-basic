import express from "express"
import cors from "cors"
import router from "./routes/url.route.js";
import connectdb from "./src/config/db_client.js";
connectdb()
const app=express();
app.use(cors())
app.use(express.json())
app.use("/",router)

app.get("/link",(req,res)=>{
  res.send("hey i am here");
})

app.listen(3000,()=>{
  console.log("server is started");

})

