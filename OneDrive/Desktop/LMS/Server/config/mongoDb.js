import mongoose from "mongoose";

const connectDb = async () =>{
    try {
        mongoose.connection.on('connected',()=>{
            console.log('connected to mongoDb')
        })
        await mongoose.connect(`${process.env.MONGO_URL}/LMS`)
        
    } catch (error) {
      console.log(error)
    }
}
export default connectDb