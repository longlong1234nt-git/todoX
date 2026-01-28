import express from "express";
import taskRoute from "./Routes/taskRouters.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();

const PORT = process.env.PORT || 5001;

const app = express();

//middleware check json, nếu = json thfi chueyren sang object để xử lý tipes

app.use(express.json());

//tránh lỗi chia sẻ rss khác nguồn (vd khac port 5001 với 5173) 
app.use(cors({origin: "http://localhost:5173"}));

// app.use(cors()); cho phép all domain đi qua or tạo 1 mảng nếu mún nhièu 

app.use("/api/tasks", taskRoute);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server start to run on ${PORT}`);
    });
});



