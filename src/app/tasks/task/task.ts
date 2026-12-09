import { Component , Input,inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import type { TaskData } from './task.model';
import { Card } from '../../shared/card/card';
import { TasksService } from '../tasks.service';

@Component({
  imports: [Card, DatePipe],
  selector: 'app-task',
  styleUrls: ['./task.css'],
  templateUrl: './task.html',
})
export class Task {
  @Input({ required: true }) task!: TaskData;
  private tasksService= inject(TasksService);


  onCompleteTask() {
    this.tasksService.removeTask(this.task.id);
  }
}
