const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");//./backend/config/db

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/auth",require("./routes/authRoutes"));
app.use("/api/books",require("./routes/bookRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{
  console.log("Server running on port 5000");
});