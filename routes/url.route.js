import express from "express";
import { getAllData,postDATA,getshort } from "../src/controller/short.cotroller.js";

const router=express.Router();
router.use(express.json())
router.get("/api/all",getAllData);
router.use(express.json());
router.post("/api/url",postDATA);
router.get("/:short",getshort)



export default router;