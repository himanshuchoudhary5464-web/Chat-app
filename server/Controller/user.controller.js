import userModel from "../models/user.model.js";
import imagekit from "../config/image.js";
import { toFile } from "@imagekit/nodejs";

async function getuser(req,res,next) {


    const userid=req.user.userId
    try{
        const allUsers=await userModel.find({_id:{$ne:userid}}).select('-password')
       
          res.status(200).send({
            msg:"user found",
            allUsers:allUsers
          })
    }
    catch(err)
    {
       
      next(err)
    }
    
    
}
// controllers/user.controller.js
export const updateProfile = async (req, res,next) => {
  try {
  
    const userId = req.user.userId || req.user._id
    const { username } = req.body

    if (!username || !username.trim()) {
      return res.status(400).json({ message: 'Username cannot be empty' })
    }

    const trimmedName = username.trim()
    if (trimmedName.length < 2 || trimmedName.length > 30) {
      return res.status(400).json({ message: 'Username must be 2–30 characters' })
    }

    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      { username: trimmedName },
      { new: true }
    ).select('-password')

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' })
    }

    // Same exact shape return karo jo /me aur /login bhejte hain
    return res.status(200).json({
      message: 'Profile updated',
      user: {
        id: updatedUser._id,
        username: updatedUser.username,
        email: updatedUser.email,
        avatar: updatedUser.avatar || '',
      },
    })
  } catch (err) {

  next(err)
  }
}

export const uploadAvatar = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please select an image' })
    }
   
      const userId = req.user.userId || req.user._id
    

    // RAM buffer -> ImageKit cloud
    const result = await imagekit.files.upload({
       file: await toFile(req.file.buffer, req.file.originalname),
      fileName: `avatar-${userId}-${Date.now()}`,
      folder: '/pingflow-avatars',
    })

    // ImageKit ka URL MongoDB mein save karo
    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      { avatar: result.url },
      { new: true }
    ).select('-password')

    return res.status(200).json({
      message: 'Avatar updated',
      user: {
        id: updatedUser._id,
        username: updatedUser.username,
        email: updatedUser.email,
        avatar: updatedUser.avatar,
      },
    })
  } catch (err) {
    next(err)
  }
}

// 2. Remove Avatar (simple DB reset)
export const removeAvatar = async (req, res, next) => {
  try {
    const userId = req.user.userId || req.user._id

    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      { avatar: '' },
      { new: true }
    ).select('-password')

    return res.status(200).json({
      message: 'Avatar removed',
      user: {
        id: updatedUser._id,
        username: updatedUser.username,
        email: updatedUser.email,
        avatar: updatedUser.avatar,
      },
    })
  } catch (err) {
    next(err)
  }
}

export default getuser