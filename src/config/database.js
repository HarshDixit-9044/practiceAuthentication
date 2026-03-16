import mongoose from "mongoose";

const connectToDB=async ()=>{
    const connect=await mongoose.connect(process.env.MONGO_URI)
    console.log("Connected to the Database...")
}

export default connectToDB