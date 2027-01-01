/// <reference lib="webworker" />
import { parse } from '@babel/parser';

import { WebWorkerEvent } from '../types/engine';
import { RuntimeEngine } from '../engine/runtime/RuntimeEngine';
import { Evaluator, ReturnValue } from '../engine/evaluator/Evaluator';

self.addEventListener("message", (event) => {
  const { action, payload } = event.data;

  try {
    if (action === 'RUN') {
      const code = payload.code;

      // 1. Parse code into AST
      const ast = parse(code, {
        sourceType: 'module',
        plugins: []
      });

      if (ast.program.body.length === 0 || ast.program.body.every((n) => n.type === 'EmptyStatement')) {
        throw new SyntaxError('No executable statements found.');
      }

      // 2. Initialize Runtime Engine
      const engine = new RuntimeEngine((runtimeEvent, state) => {
        self.postMessage({
          type: 'ENGINE_UPDATE',
          snapshot: { event: runtimeEvent, state },
          timestamp: Date.now()
        } as WebWorkerEvent);
      });

      // 3. Post INIT_SUCCESS
      self.postMessage({ type: 'INIT_SUCCESS', timestamp: Date.now() } as WebWorkerEvent);

      // 4. Initialize Evaluator
      const evaluator = new Evaluator(engine);

      // 5. Setup Global Scope
      const globalEnvId = engine.createEnvironment(null);
      engine.pushExecutionContext('Global', globalEnvId, globalEnvId, null, ast.program.loc);

      // Mock console.log for global env so the Evaluator doesn't error when looking it up
      engine.declareVariable(globalEnvId, 'console', {
         __isEngineObject: true,
         data: { log: 'MOCKED_LOG' }
      }, 'const');

      // 6. Execute AST via Generator
      const generator = evaluator.evaluate(ast.program, globalEnvId);
      
      let stepResult = generator.next();
      while (!stepResult.done) {
         // Evaluate step by step, which internally calls engine methods that emit snapshots.
         stepResult = generator.next();
      }

      // 7. Event Loop Execution
      // Teardown Global Scope first, because in real JS, the global stack frame is empty when tasks run
      engine.popExecutionContext();

      let taskIterationCount = 0;
      const MAX_TASKS = 500; // Prevent infinite loops in the simulation

      while (engine.hasPendingTasks() && taskIterationCount++ < MAX_TASKS) {
         const task = engine.getNextTask() as any;
         if (task) {
            const { callbackNode, isMicrotask } = task;
            if (callbackNode && callbackNode.__isEngineFunction) {
               const { node, envId } = callbackNode.data;
               const funcName = node.id?.name || 'anonymous';
               
               // Create Execution Context for the task
               const taskEnvId = engine.createEnvironment(envId);
               
               // Map task arguments
               if (task.args && node.params) {
                  node.params.forEach((param: any, index: number) => {
                     if (param.type === 'Identifier') {
                        engine.declareVariable(taskEnvId, param.name, task.args![index], 'var');
                     }
                  });
               }

               engine.pushExecutionContext(funcName, taskEnvId, taskEnvId, null, node.loc);
               
               // Execute task
               let resultValue = undefined;
               let threwError = false;
               let errorValue = undefined;
               
               try {
                  if (node.body.type === 'BlockStatement') {
                     const taskGen = evaluator.evaluate(node.body, taskEnvId);
                     let tStep = taskGen.next();
                     while (!tStep.done) {
                        tStep = taskGen.next();
                     }
                     if (tStep.value instanceof ReturnValue) {
                        resultValue = tStep.value.value;
                     }
                  } else {
                     const taskGen = evaluator.evaluate(node.body, taskEnvId);
                     let tStep = taskGen.next();
                     while (!tStep.done) {
                        tStep = taskGen.next();
                     }
                     resultValue = tStep.value;
                  }
               } catch (e: any) {
                  threwError = true;
                  errorValue = e.message || String(e);
               }

               // Teardown Context
               engine.popExecutionContext();

               if (task.promiseToResolve) {
                  if (threwError) {
                     engine.rejectPromise(task.promiseToResolve, errorValue);
                  } else {
                     engine.resolvePromise(task.promiseToResolve, resultValue);
                  }
               } else if (threwError) {
                  engine.error([errorValue]);
               }
            }
            engine.completeTask(isMicrotask);
         }
      }

      engine.finish();

      // 8. Post COMPLETE
      self.postMessage({ type: 'COMPLETE', timestamp: Date.now() } as WebWorkerEvent);

    } else {
      console.warn(`Unknown action: ${action}`);
    }
  } catch (error: any) {
    self.postMessage({
      type: 'ERROR',
      error: error.message || String(error),
      timestamp: Date.now()
    } as WebWorkerEvent);
  }
});
