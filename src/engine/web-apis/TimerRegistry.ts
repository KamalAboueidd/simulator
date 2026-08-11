import { WebAPITimer } from '@/types/engine';

export class TimerRegistry {
  private timers: WebAPITimer[] = [];

  public register(timer: WebAPITimer) {
    this.timers.push(timer);
    // Sort by expiresAt to easily find the next timer
    this.timers.sort((a, b) => a.expiresAt - b.expiresAt);
  }

  public getExpired(currentTime: number): WebAPITimer[] {
    const expired: WebAPITimer[] = [];
    while (this.timers.length > 0 && this.timers[0].expiresAt <= currentTime) {
      expired.push(this.timers.shift()!);
    }
    return expired;
  }

  public getNextExpirationTime(): number | null {
    if (this.timers.length === 0) return null;
    return this.timers[0].expiresAt;
  }

  public getSnapshot(): WebAPITimer[] {
    return [...this.timers];
  }

  public clear(id: string) {
    this.timers = this.timers.filter(t => t.id !== id);
  }
}
