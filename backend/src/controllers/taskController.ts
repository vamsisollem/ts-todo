import { Request, Response } from "express";
import Task from "../models/task";

// Get all tasks for the authenticated user
export const getTasks = async (req: any, res: Response) => {
  try {
    const tasks = await Task.find({ userId: req.user.id });
    res.json(tasks);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};

// Create a new task for the authenticated user
export const createTask = async (req: any, res: Response) => {
  try {
    const task = new Task({ text: req.body.text, completed: false, userId: req.user.id });
    const savedTask = await task.save();
    res.status(201).json(savedTask);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: 'Failed to create task' });
  }
};

// Update a task's completion status
export const updateTask = async (req: any, res: Response) => {
  try {
    const { id } = req.params;
    const { completed } = req.body;
    const updatedTask = await Task.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { completed },
      { new: true }
    );
    if (!updatedTask) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(updatedTask);
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ error: 'Failed to update task' });
  }
};

// Delete a task
export const deleteTask = async (req: any, res: Response) => {
  try {
    const { id } = req.params;
    const deletedTask = await Task.findOneAndDelete({ _id: id, userId: req.user.id });
    if (!deletedTask) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: 'Failed to delete task' });
  }
};
