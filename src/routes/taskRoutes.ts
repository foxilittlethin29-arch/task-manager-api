import { Router } from 'express';
import { TaskController } from '../controllers/TaskController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { createTaskSchema, updateTaskSchema, taskQuerySchema } from '../utils/validation';

const router = Router();
const taskController = new TaskController();

router.use(authenticate);

router.get('/', validate(taskQuerySchema), taskController.getTasks);
router.get('/:id', taskController.getTaskById);
router.post('/', validate(createTaskSchema), taskController.createTask);
router.put('/:id', validate(updateTaskSchema), taskController.updateTask);
router.delete('/:id', taskController.deleteTask);
router.patch('/:id/status', taskController.updateTaskStatus);

export default router;