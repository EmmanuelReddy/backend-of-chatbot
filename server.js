import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import chatRoute from "./routes/chat.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/chat", chatRoute);

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`MindCare AI server running on port ${PORT}`);
});
