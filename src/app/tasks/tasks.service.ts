import { Injectable } from '@angular/core';
import { NewTaskData } from "./task/task.model";

@Injectable({
  providedIn: 'root'
})
export class TasksService {
    private tasks = [
        {
        id: 't1',
        userId: 'u1',
        title: 'Learn Angular',
        summary: 'Learn the basics of Angular development.',
        dueDate: '2024-06-01',
        },
        {
        id: 't2',
        userId: 'u1',
        title: 'Build a Simple App',
        summary: 'Create a simple Angular application.',
        dueDate: '2024-06-15',
        },
        {
        id: 't3',
        userId: 'u2',
        title: 'Write Unit Tests',
        summary: 'Write unit tests for your Angular components.',
        dueDate: '2024-06-10',
        },
  ];

  getUserTasks(userId: string) {
    return this.tasks.filter(task => task.userId === userId);
  }

  addTask(taskData: NewTaskData, userId: string) {
    this.tasks.unshift({
      id: new Date().getTime().toString(),
      userId: userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.dueDate
    });
  }

  removeTask(Id: string) {
    this.tasks = this.tasks.filter(task => task.id !== Id);
  }
}