import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        status: {
            type: String,
            enum:["active","complete"],
            default: "active",
        },
        completedAt: {
            type: Date,
            default: null,
        },

        
    },
    {
        timestamps: true,
        //created at and updated at tự động thêm vào
    }
);

//tạo model dựa trên schema
//tự schema vừa đĩnh nghĩa, sinh ra một model task
const Task = mongoose.model("Task", taskSchema);
export default Task;