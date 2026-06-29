import mongoose from "mongoose";

const taskSchema = mongoose.Schema(
  {
    task: String,
    complete: Boolean,
    userId: String,
    priority: String,
    category: String,
    dueDate: Date,
    pinned: Boolean,
    description: String,
  },
  { timestamps: true },
);

export default mongoose.model("Task", taskSchema);
