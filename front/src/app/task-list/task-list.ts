import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { RouterModule } from '@angular/router';
import { TaskService } from '../services/task.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, provideNativeDateAdapter } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-task-list',
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatNativeDateModule, MatListModule, MatCheckboxModule, RouterModule, MatFormFieldModule, MatDatepickerModule, MatInputModule, ],
  standalone: true,
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
  providers: [
    provideNativeDateAdapter()
  ],
})
export class TaskList {
  tasks$: any = [
  ];

  taskForm = new FormGroup({
    description: new FormControl(''),
    date: new FormControl(new Date()),
  });

  constructor(private taskService: TaskService) {
  }

  ngOnInit() {
    this.getTasks();
  }

  getTasks(): void{
    this.tasks$ = this.taskService.getTasks();
  }

  addTask(): void {
    const dateValue = this.taskForm.value.date; 
    const data = {
      description: this.taskForm.value.description || '',
      date: dateValue ? dateValue.toLocaleDateString('es-MX') : '',
      isCompleted: false
    };

    this.taskService.postTask(data).subscribe({
      next: (newTask) => {
        this.tasks$.push(newTask);
        this.taskForm.reset();
      },
      error: (err) => console.error(err)
    });

    this.taskForm.reset();
    this.getTasks();
  }

  trackById(index: number, task: any) {
    return task.id;
  }
}
