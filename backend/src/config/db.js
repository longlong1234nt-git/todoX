import mongoose from "mongoose";

export const connectDB = async () => {
    try{
        await mongoose.connect(
            process.env.MONGODB_CONNECTIONSTRING
        );
        console.log("Connect database successfully!");

    }catch (error) {
        console.error("Error when connect database", error);
        process.exit(1);
        // số 1 exit with error
        //số 0 exit with success

    }
};