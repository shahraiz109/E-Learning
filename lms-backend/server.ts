// import { app } from "./app";
// import { v2 as cloudinary } from "cloudinary";
// import connectDB from "./utils/db";
// require("dotenv").config();

// // cloudinary config
// cloudinary.config({
//   cloud_name: process.env.CLOUD_NAME,
//   api_key: process.env.CLOUD_API_KEY,
//   api_secret: process.env.CLOUD_SECRET_KEY,
// });

// // create server

// app.listen(process.env.PORT, () => {
//   console.log(`server is connected with port ${process.env.PORT}`);
//   connectDB();
// });

// SETUP FOR AWS SERVER DEPLOYMENT//



import { app } from "./app";
import { v2 as cloudinary } from "cloudinary";
import connectDB from "./utils/db";
require("dotenv").config();

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_SECRET_KEY,
});

const startServer = async () => {
  try {
    // Connect to MongoDB before accepting requests
    await connectDB();

    const PORT = Number(process.env.PORT) || 8000;

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
