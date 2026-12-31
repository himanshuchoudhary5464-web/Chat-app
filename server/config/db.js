import mongoose from "mongoose"


async function connectDb() {
    
    try{

     await mongoose.connect("mongodb+srv://himanshuchoudhary5464_db_user:LlwswVzkry9wagIy@cluster0.bem0itt.mongodb.net/mern_chat_app")
     console.log("db is connted sucessfully")
    }
    catch(err)
    {
        console.log(err,"err")
        process.exit(1)
    }
}
export default connectDb