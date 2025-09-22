import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Task {
  id?: number;
  description: string;
  isCompleted: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private apiUrl = 'http://localhost:5263/api/tasks';

  constructor(private http: HttpClient) {}

    // GET /api/tasks
    getTasks(): Observable<Task[]> {
        return this.http.get<Task[]>(this.apiUrl);
    }

    // GET /api/tasks
    getTask(id: string): Observable<Task[]> {
        return this.http.get<Task[]>(`${this.apiUrl}/${id}`);
    }

    // POST /api/tasks
    postTask(task: Task): Observable<Task> {
        return this.http.post<Task>(this.apiUrl, task);
    }   
}