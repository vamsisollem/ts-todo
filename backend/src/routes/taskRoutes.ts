import { Router } from "express";
import {getTasks, createTask, updateTask, deleteTask} from "../controllers/taskController";
import authenticateToken from "../Middleware/authenticateToken";

const router = Router();

// Apply authentication middleware to all task routes
router.use(authenticateToken);

// Get all tasks
router.get('/', getTasks);

// Create a new task
router.post('/', createTask);

// Update a task's completion status
router.put('/:id', updateTask);

// Delete a task
router.delete('/:id', deleteTask);

export default router;