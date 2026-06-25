import { Prisma, TaskStatus } from '@prisma/client';
import { prisma } from '../utils/prisma';
import { TaskQueryParams } from '../types';

export class TaskRepository {
  async findById(id: string, userId: string) {
    return prisma.task.findFirst({
      where: { id, userId },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });
  }

  async findAll(
    userId: string,
    params: TaskQueryParams
  ): Promise<{ tasks: Prisma.TaskGetPayload<{}>[]; total: number }> {
    const {
      page = 1,
      limit = 10,
      search,
      status,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = params;

    const skip = (page - 1) * limit;

    const where: Prisma.TaskWhereInput = {
      userId,
      ...(status && { status }),
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const orderBy: Prisma.TaskOrderByWithRelationInput = {
      [sortBy]: sortOrder,
    };

    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: {
          user: {
            select: {
              id: true,
              email: true,
              name: true,
            },
          },
        },
      }),
      prisma.task.count({ where }),
    ]);

    return { tasks, total };
  }

  async create(data: Prisma.TaskCreateInput) {
    return prisma.task.create({
      data,
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });
  }

  async update(id: string, userId: string, data: Prisma.TaskUpdateInput) {
    return prisma.task.updateMany({
      where: { id, userId },
      data,
    });
  }

  async delete(id: string, userId: string) {
    return prisma.task.deleteMany({
      where: { id, userId },
    });
  }

  async exists(id: string, userId: string): Promise<boolean> {
    const count = await prisma.task.count({
      where: { id, userId },
    });
    return count > 0;
  }

  async updateStatus(id: string, userId: string, status: TaskStatus) {
    return prisma.task.updateMany({
      where: { id, userId },
      data: { status },
    });
  }
}