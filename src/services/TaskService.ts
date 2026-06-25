import { TaskQueryParams, PaginatedResponse, CreateTaskInput, UpdateTaskInput } from '../types';
import { TaskRepository } from '../repositories/TaskRepository';
import { NotFoundError, AppError } from '../types';
import { TaskStatus } from '@prisma/client';

export class TaskService {
  private taskRepository: TaskRepository;

  constructor() {
    this.taskRepository = new TaskRepository();
  }

  async getTasks(userId: string, params: TaskQueryParams): Promise<PaginatedResponse<any>> {
    const { tasks, total } = await this.taskRepository.findAll(userId, params);

    const page = params.page || 1;
    const limit = params.limit || 10;
    const totalPages = Math.ceil(total / limit);

    return {
      data: tasks,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };
  }

  async getTaskById(userId: string, taskId: string) {
    const task = await this.taskRepository.findById(taskId, userId);
    if (!task) {
      throw new NotFoundError('Task');
    }
    return task;
  }

  async createTask(userId: string, input: CreateTaskInput) {
    const task = await this.taskRepository.create({
      title: input.title,
      description: input.description,
      status: input.status || TaskStatus.TODO,
      user: {
        connect: { id: userId },
      },
    });

    return task;
  }

  async updateTask(userId: string, taskId: string, input: UpdateTaskInput) {
    const exists = await this.taskRepository.exists(taskId, userId);
    if (!exists) {
      throw new NotFoundError('Task');
    }

    const updateData: any = {};
    if (input.title !== undefined) updateData.title = input.title;
    if (input.description !== undefined) updateData.description = input.description;
    if (input.status !== undefined) updateData.status = input.status;

    await this.taskRepository.update(taskId, userId, updateData);

    return this.getTaskById(userId, taskId);
  }

  async deleteTask(userId: string, taskId: string) {
    const exists = await this.taskRepository.exists(taskId, userId);
    if (!exists) {
      throw new NotFoundError('Task');
    }

    await this.taskRepository.delete(taskId, userId);
  }

  async updateTaskStatus(userId: string, taskId: string, status: TaskStatus) {
    const exists = await this.taskRepository.exists(taskId, userId);
    if (!exists) {
      throw new NotFoundError('Task');
    }

    await this.taskRepository.updateStatus(taskId, userId, status);

    return this.getTaskById(userId, taskId);
  }
}