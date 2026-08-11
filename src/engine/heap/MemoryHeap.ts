import { MemoryHeapItem } from '@/types/engine';

export class MemoryHeap {
  private items: Map<string, MemoryHeapItem> = new Map();
  private maxHeapSize: number = 1000;

  constructor() {}

  public allocate(type: string, value: any, size: number = 8): string {
    // Check if the exact object reference already exists in the heap
    for (const [existingId, item] of this.items.entries()) {
      if (item.value === value) {
        return existingId;
      }
    }

    if (this.items.size >= this.maxHeapSize) {
      throw new Error('Heap out of memory limit (Simulated)');
    }

    const address = `0x${Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, '0')}`;
    const id = `heap-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const item: MemoryHeapItem = {
      id,
      address,
      type,
      value,
      size,
      references: []
    };

    this.items.set(id, item);
    return id; // Return the reference ID to the allocated memory
  }

  public get(id: string): MemoryHeapItem | undefined {
    return this.items.get(id);
  }

  public update(id: string, value: any) {
    const item = this.items.get(id);
    if (item) {
      item.value = value;
    }
  }

  public free(id: string) {
    this.items.delete(id);
  }

  public getSnapshot(): MemoryHeapItem[] {
    return Array.from(this.items.values());
  }
}
