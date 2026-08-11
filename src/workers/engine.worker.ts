/// <reference lib="webworker" />
import { WebWorkerEvent } from '../types/engine';
import { SimulationEngine } from '../engine';

// Initialize the isolated SimulationEngine
const engine = new SimulationEngine((event: WebWorkerEvent) => {
  self.postMessage(event);
});

self.addEventListener("message", (event) => {
  const { action, payload } = event.data;

  try {
    switch (action) {
      case 'RUN':
        // Run fully synchronously for results
        engine.init(payload.code);
        engine.run();
        break;
      case 'INIT':
        // Initialize for step-by-step debugging
        engine.init(payload.code);
        break;
      case 'STEP':
        // Step once
        engine.step();
        break;
      default:
        console.warn(`Unknown action: ${action}`);
    }
  } catch (error: any) {
    self.postMessage({
      type: 'ERROR',
      error: error.message,
      timestamp: Date.now()
    } as WebWorkerEvent);
  }
});
