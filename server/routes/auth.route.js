import express from 'express'
import createUser from "../Controller/Auth.controller.js"
import authUser from '../middleware/Auth.middleware.js'


const router=express.Router()

router.post('/register',createUser.createUser)
router.post('/login',createUser.loginuser)
router.get('/me',authUser,createUser.authMe)
router.post('/logout',authUser,createUser.logOut)


export default {router}