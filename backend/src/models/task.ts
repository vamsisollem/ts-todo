import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  text: String,
  completed: { type: Boolean, default: false },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
},{collection: 'tasks'});

const Task = mongoose.model('Task', taskSchema);

export default Task;