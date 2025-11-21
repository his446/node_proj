import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const conInst = await mongoose.connect(`${process.env.MONGO_URI}`);
    console.log(`\n MongoDb connected !
      ${conInst.connection.host};
      `);
  } catch (error) {
    console.log("Mongodb Connection Failed!", error);
    process.exit(1);
  }
};

export default connectDb;
