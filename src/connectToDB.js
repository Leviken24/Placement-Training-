import mongoose from 'mongoose';

export const connectToDatabase=async () => {
    try{
        await mongoose.connect(process.env.mongo_url);
    console.log("Connected to the database successfully!");
}
    catch(error)
    {
        console.log("error while connecting to the db", error)
    }

}