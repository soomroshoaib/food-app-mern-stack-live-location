import express from 'express'
import { Logout, signIn, signUp } from '../controllers/auth.controllers.js'

const authRouter = express.Router()

authRouter.post("/signup", signUp)
authRouter.post("/signin", signIn)
authRouter.post("/Logout", Logout )

export default authRouter