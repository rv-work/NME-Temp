import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from 'cookie-parser';

import authRouter from "./Routes/AuthRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

app.use(cors({
  origin: [
    'https://med-link-rvn.vercel.app/',
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
  optionsSuccessStatus: 200,
}));



app.use("/api/auth", authRouter);



app.get("/", (req, res) => {
  res.json({
    message: "Hii There",
    status: "online",
    timestamp: new Date().toISOString()
  });
});


app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
    path: req.path
  });
});



const PORT = process.env.PORT || 5000;


server.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});