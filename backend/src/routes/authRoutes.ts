import express from "express"
import { authenticateUser, logOutUser, registerUser } from "../controllers/authController"

const router=express.Router()

// http://localhost:3000/register
router.post("/register",registerUser)

router.post("/login",authenticateUser)

router.post("logout",logOutUser)
 
export default router