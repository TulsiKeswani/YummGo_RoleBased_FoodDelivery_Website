import mongoose from "mongoose";
async function connectDb(){
    const dburl = process.env.MONGODB_URL;
    try {
        await mongoose.connect(dburl);
        console.log("Database Connected");
    } catch (error) {
        console.log("Error in Connection",error.message);
    }
}
export default connectDb