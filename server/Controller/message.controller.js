import messageModel from "../models/message.model.js"

async function getmessage(req,res,next) {
    

    try{
    const userid=req.user.userId
    const other_userid=req.params.other_userid

    const limit = Math.min(parseInt(req.query.limit) || 20, 50)
    const before = req.query.before

        if (!before) {
      await messageModel.updateMany(
        { SenderID: other_userid, ReceiverID: userid, isRead: false },
        { $set: { isRead: true } }
      )
    }

    const query = {
        $or: [
            { SenderID: userid, ReceiverID: other_userid },
            { SenderID: other_userid, ReceiverID: userid },
        ],
    }
    if (before && mongoose.Types.ObjectId.isValid(before)) {
        query._id = { $lt: new mongoose.Types.ObjectId(before) }
    }
    
    const allmessage=await messageModel.find(query).sort({ _id: -1 })
    

    const hasMore = allmessage.length > limit
    if (hasMore) {
      allmessage.pop() // 21st extra doc hata do
    }

    allmessage.reverse()
  
        if(!allmessage)
        {
            
           return res.status(404).send({
                msg:"no messages found"
            })
        }

        
          
          res.status(200).send({
            msg:"messages found",
            allmessage:allmessage,
            hasMore:hasMore
          })
    }
    catch(err)
    {
   
     next(err)
    }
    
    
}
import mongoose from 'mongoose'

export const getUnreadCounts = async (req, res) => {
  try {
 
    const myId = req.user.userId || req.user._id

    const counts = await messageModel.aggregate([
      {
        $match: {
      
          ReceiverID: new mongoose.Types.ObjectId(myId),
          isRead: false,
        },
      },
      {
        $group: {
          _id: '$SenderID',
          count: { $sum: 1 },
        },
      },
    ])

    // Array [{ _id: "67a...", count: 3 }] ko fast lookup object { "67a...": 3 } bana do
    const unreadMap = {}
    counts.forEach((item) => {
      unreadMap[item._id.toString()] = item.count
    })

    res.status(200).json({ unreadCounts: unreadMap })
  } catch (err) {
  
    res.status(500).json({ message: 'Failed to fetch unread counts' })
  }
}

export default getmessage