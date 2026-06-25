import { Response } from 'express';
import { TaskService } from '../services/TaskService';
import { AuthenticatedRequest } from '../types';
import { createTaskSchema, updateTaskSchema, taskQuerySchema } from '../utils/validation';
import { validate } from '../middleware/validation';

export class TaskController {
  private taskService: TaskService;

  constructor() {
    this.taskService = new TaskService();
  }

  getTasks = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const userId = req.user!.id;
      const queryParams = taskQuerySchema.parse(req.query);
      const result = await this.taskService.getTasks(userId, queryParams);

      res.status(200).json({
        status: 'success',
        data: result.data,
        meta: result.meta,
      });
    } catch (error) {
      throw error;
    }
  };

  getTaskById = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const userId = req.user!.id;
      const taskId = req.params.id;
      const task = await this.taskService.getTaskById(userId, taskId);

      res.status(200).json({
        status: 'success',
        data: task,
      });
    } catch (error) {
      throw error;
    }
  };

  createTask = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const userId = req.user!.id;
      const validatedData = createTaskSchema.parse(req.body);
      const task = await this.taskService.createTask(userId, validatedData);

      res.status(201).json({
        status: 'success',
        data: task,
      });
    } catch (error) {
      throw error;
    }
  };

  updateTask = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const userId = req.user!.id;
      const taskId = req.params.id;
      const validatedData = updateTaskSchema.parse(req.body);
      const task = await this.taskService.updateTask(userId, taskId, validatedData);

      res.status(200).json({
        status: 'success',
        data: task,
      });
    } catch (error) {
      throw error;
    }
  };

  deleteTask = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const userId = req.user!.id;
      const taskId = req.params.id;
      await this.taskService.deleteTask(userId, taskId);

      res.status(204).send();
    } catch (error) {
      throw error;
    }
  };

  updateTaskStatus = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const userId = req.user!.id;
      const taskId = req.params.id;
      const { status } = req.body;

      if (!status) {
        throw new Error('Status is required');
      }

      const task = await this.taskService.updateTaskStatus(userId, taskId, status);

      res.status(200).json({
        status: 'success',
        data: task,
      });
    } catch (error) {
      throw error;
    }
  };
}