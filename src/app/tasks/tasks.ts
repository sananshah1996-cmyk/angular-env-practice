import { Component, Input, signal } from '@angular/core';
import { Task } from './task/task';
import { NewTask } from './new-task/new-task';
import type { NewTaskData } from './new-task/new-task.model';
import { TasksService } from './tasks.service';

@Component({
  imports: [Task, NewTask],
  selector: 'app-tasks',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class Tasks {
onCompleteTask($event: string) {
throw new Error('Method not implemented.');
}
  @Input({ required: true }) userId!: string;
  @Input({ required: true }) selectedUserName!: string;
  
  /** Gibt an, ob der Dialog zum Anlegen einer Aufgabe geöffnet ist. */
  isAddingTask = false;

  constructor(private tasksService: TasksService) {}

  get selectedUserTasks() {
    return this.tasksService.getUserTasks(this.userId);
  }

  onCloseAddTask() {
    this.isAddingTask = false;
  }
  onStartAddTask() {
    this.isAddingTask = true;
  }

  onAddTask(newTaskData: NewTaskData) {
    this.tasksService.addTask(newTaskData, this.userId);
    this.isAddingTask = false;
  }
}