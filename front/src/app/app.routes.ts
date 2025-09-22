import { Routes } from '@angular/router';
import { TaskDetail } from './task-detail/task-detail';
import { TaskList } from './task-list/task-list';

export const routes: Routes = [
    { path: '', component: TaskList },
    { path: 'task/:id', component: TaskDetail },
    { path: '**', component: TaskList },
];

