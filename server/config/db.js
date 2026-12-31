import mongoose from "mongoose"
import "dotenv/config"


async function connectDb() {
    
    try{

     await mongoose.connect(process.env.MONGO_URI)
     console.log("db is connted sucessfully")
    }
    catch(err)
    {
        console.log(err,"err")
        process.exit(1)
    }
}
export default connectDb