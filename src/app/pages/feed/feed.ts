import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

import { TasksService, Task } from '../../services/tasks.service';
import { RequestsService } from '../../services/requests.service';

@Component({
  selector: 'app-feed',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './feed.html',
  styleUrl: './feed.scss',
})
export class Feed {

  tasks: Task[] = [];
  loading = true;
  errorMessage: string | null = null;

  requestingTaskId: number | null = null;

  // 🔥 Track requested tasks
  requestedTasks: Set<number> = new Set();

  constructor(
    private tasksService: TasksService,
    private requestsService: RequestsService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.errorMessage = null;

    this.tasksService.getFeedTasks().subscribe({
      next: (tasks) => {
        this.tasks = tasks.map(task => ({
          ...task,
          id: Number(task.id)
        }));

        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this.errorMessage = err?.error?.message || 'Failed to load feed tasks';
      },
    });
  }

  // 🔥 Check if already requested
  isRequested(taskId: number): boolean {
    return this.requestedTasks.has(taskId);
  }

  // 🔥 Request Task
  onRequest(taskId: number): void {

    // 🚫 Already requested
    if (this.isRequested(taskId)) {
      this.toastr.info('Already requested this task ⚠️');
      return;
    }

    if (this.requestingTaskId !== null) return;

    this.requestingTaskId = taskId;

    this.requestsService.sendRequest(taskId).subscribe({
      next: () => {
        this.toastr.success('Request sent successfully ✅');

        // 🔥 Mark as requested
        this.requestedTasks.add(taskId);

        this.requestingTaskId = null;
      },
      error: (err) => {
        console.error(err);
        this.toastr.error('Failed to send request ❌');
        this.requestingTaskId = null;
      },
    });
  }

}