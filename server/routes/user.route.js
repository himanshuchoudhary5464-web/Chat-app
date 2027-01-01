import express from "express"
import getuser from "../Controller/user.controller.js"
import authUser from "../middleware/Auth.middleware.js"
import { upload } from "../middleware/multer.midddleware.js"
import { uploadAvatar ,removeAvatar } from "../Controller/user.controller.js"
import { updateProfile } from "../Controller/user.controller.js"




const router=express.Router()

router.get("/users",authUser,getuser)
router.patch('/profile',authUser, updateProfile)

router.patch('/avatar', authUser, upload.single('avatar'), uploadAvatar)
router.delete('/avatar', authUser, removeAvatar)

export default router

