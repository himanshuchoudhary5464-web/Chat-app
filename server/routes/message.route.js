import express from "express"
import messageModel from "../models/message.model.js"
import getuser from "../Controller/user.controller.js"
import authUser from "../middleware/Auth.middleware.js"
import { getUnreadCounts } from "../Controller/message.controller.js"


import getmessage from "../Controller/message.controller.js"


const router=express.Router()

router.get("/message/unread",authUser,getUnreadCounts)
router.get("/message/:other_userid",authUser,getmessage)


export default router