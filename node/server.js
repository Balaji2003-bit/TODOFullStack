import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import jwt from "jsonwebtoken";
import User from "./userSchema.js";
import Task from "./taskSchema.js";
import bcrypt from "bcryptjs";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

//UserSchema for Login/Register

app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({
        message: "User Already Exists",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashPassword,
    });
    await newUser.save();

    res.json({
      message: "Register sucessfull",
    });
  } catch (error) {
    console.log(error);
  }
});

const auth = async (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) {
    return res.json({
      message: "no Token",
    });
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decode;
    next();
  } catch (error) {
    return res.json({
      message: "Invalid Token",
    });
    console.log(error);
  }
};

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.json({
        message: "Invalid User",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({
        message: "Wrong Password",
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({
      message: "Login Successful",
      token,
    });
  } catch (error) {
    console.log(error);
  }
});

app.get("/profile", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({
      message: "Welcome",
      id: user._id,
      name: user.name,
      email: user.email,
    });
  } catch (error) {
    console.log(error);
  }
});

//TaskSchema for Tasks

app.post("/task", auth, async (req, res) => {
  try {
    const { task, complete, priority, category, dueDate, pinned, description } =
      req.body;
    const newTask = new Task({
      task,
      complete,
      priority,
      category,
      dueDate,
      pinned,
      description,
      userId: req.user.id,
    });
    await newTask.save();
    res.json({
      message: "Task Added",
    });
  } catch (error) {
    console.log(error);
  }
});

app.get("/task", auth, async (req, res) => {
  try {
    const task = await Task.find({
      userId: req.user.id,
    });
    if (task.length === 0) {
      return res.json({
        message: "Task Not Found",
      });
    }
    res.json({
      task: task,
    });
  } catch (error) {
    console.log(error);
  }
});

app.put("/task/:id", auth, async (req, res) => {
  try {
    const { task, complete, priority, category, dueDate, pinned, description } =
      req.body;
    const updateTask = await Task.findByIdAndUpdate(req.params.id, {
      task,
      complete,
      priority,
      category,
      dueDate,
      pinned,
      description,
    });
    if (!updateTask) {
      return res.json({
        message: "Task Not Exist",
      });
    }
    res.json({
      message: "Updated Sucessfully",
    });
  } catch (error) {
    console.log(error);
  }
});

app.delete("/task/:id", auth, async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.json({
        message: "Task Not Found",
      });
    }
    res.json({
      message: "Deleted sucessfully ",
    });
  } catch (error) {
    console.log(error);
  }
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((error) => console.log(error));

app.listen(5000, () => {
  console.log("Server running");
});
