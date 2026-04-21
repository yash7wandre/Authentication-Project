import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";

import connectDB from "./config/mongobd.js";
import authRoutes from "./routes/authRoutes.js";
import userRouter from "./routes/userRoutes.js";

const app = express();
const port = process.env.PORT || 4000;
connectDB();

// const allowedOrigins = ["http://localhost:5173"];
const allowedOrigins = [
  "http://localhost:5173",
  "https://authentication-frontend-sooty.vercel.app",
];

app.use(express.json());
app.use(cookieParser());
app.use(cors({origin: allowedOrigins, credentials: true }));

//API endpoints
app.get("/", (req, res) => {
  res.send("API is working");
});
app.use("/api/auth", authRoutes);
app.use("/api/user", userRouter);

app.listen(port, () => console.log(`Server is running at PORT ${port}`));
