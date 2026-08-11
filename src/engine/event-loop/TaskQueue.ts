import { QueuedTask } from '@/types/engine';

export class TaskQueue {
  private queue: QueuedTask[] = [];

  constructor() {}

  public enqueue(task: QueuedTask) {
    this.queue.push(task);
  }

  public dequeue(): QueuedTask | undefined {
    return this.queue.shift();
  }

  public isEmpty(): boolean {
    return this.queue.length === 0;
  }

  public getSnapshot(): QueuedTask[] {
    return [...this.queue];
  }
}

export class MicrotaskQueue {
  private queue: QueuedTask[] = [];

  constructor() {}

  public enqueue(task: QueuedTask) {
    this.queue.push(task);
  }

  public dequeue(): QueuedTask | undefined {
    return this.queue.shift();
  }

  public isEmpty(): boolean {
    return this.queue.length === 0;
  }

  public getSnapshot(): QueuedTask[] {
    return [...this.queue];
  }
}
