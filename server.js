require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bookRoutes = require("./routes/bookRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/test", (req, res) => {
  res.json({ message: "server is running" });
});

//book route
app.use("/books", bookRoutes);

//mongo connect
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("connected mongo success");
  } catch (error) {
    console.log("error connecting to mongodb", error);
    process.exit(1);
  }
};

//start the server
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log("server runnign");
    console.log("test route");
  });
};

startServer();
