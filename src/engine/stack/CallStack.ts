import { CallStackFrame } from '@/types/engine';

export class CallStack {
  private frames: CallStackFrame[] = [];
  private maxStackSize: number = 10000;

  constructor() {}

  public push(frame: CallStackFrame) {
    if (this.frames.length >= this.maxStackSize) {
      throw new Error('Maximum call stack size exceeded (Simulated)');
    }
    this.frames.push(frame);
  }

  public pop(): CallStackFrame | undefined {
    return this.frames.pop();
  }

  public peek(): CallStackFrame | undefined {
    return this.frames[this.frames.length - 1];
  }

  public isEmpty(): boolean {
    return this.frames.length === 0;
  }

  public getSnapshot(): CallStackFrame[] {
    // Return a shallow copy of frames
    return [...this.frames];
  }
}
