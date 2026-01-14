import {loadlink,posted,getshorturl} from "../services/short.service.js"
import crypto from "crypto";

export const getAllData=async(req,res)=>{
  try {
     const link=await loadlink();
  res.json(link)
  } catch (error) {
    console.log("error found in servicesf")
  }
 
}

export const postDATA=async(req,res)=>{
 const {short,url}=req.body;
if(!url){
  res.status(400).json({message:"URL is required "})
}
const short_code=short||crypto.randomBytes(4).toString("hex");

const link=await loadlink();
if(link[short_code]){
  res.send("write a valid short_code as shortcode already exists")
  
}
  
  const result=posted(url,short_code);
await res.status(201).json(result)

}

export const getshort=async (req,res)=>{
const short=req.params.short;
const link=await getshorturl(short);
res .redirect(link.url)
}