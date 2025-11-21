import dotenv from "dotenv";
import app from "./app";
import connectDb from "./config/database";

dotenv.config({
  path: "./.env",
});

const startServer = async () => {
  try {
    await connectDb();

    app.on("error", (error) => {
      console.log("ERROR", error);
      throw error;
    });
    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running on port: ${process.env.PORT}`);
    });
  } catch (error) {
    console.log("MongoDb Connection Failed !", error);
  }
};

startServer();
