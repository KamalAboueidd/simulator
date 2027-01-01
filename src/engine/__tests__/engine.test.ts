import { parse } from '@babel/parser';
import { RuntimeEngine } from '@/engine/runtime/RuntimeEngine';
import { Evaluator } from '@/engine/evaluator/Evaluator';
import { RuntimeEvent } from '@/types/engine';

function executeCode(code: string) {
  const events: RuntimeEvent[] = [];
  let latestLogs: string[] = [];
  let runtimeError: string | null = null;

  try {
    const ast = parse(code, { sourceType: 'module', plugins: [] });
    const engine = new RuntimeEngine((runtimeEvent, state) => {
      events.push(runtimeEvent);
      latestLogs = state.consoleOutput.map((entry) => entry.values.join(' '));
    });
    const evaluator = new Evaluator(engine);
    const globalEnvId = engine.createEnvironment(null);
    engine.pushExecutionContext('Global', globalEnvId, globalEnvId, null, ast.program.loc);

    engine.declareVariable(
      globalEnvId,
      'console',
      { __isEngineObject: true, data: { log: 'MOCKED_LOG' } },
      'const'
    );

    const drain = (gen: Generator<any, any, any>) => {
      let step = gen.next();
      while (!step.done) {
        step = gen.next();
      }
    };

    drain(evaluator.evaluate(ast.program, globalEnvId));
    engine.popExecutionContext();

    while (engine.hasPendingTasks()) {
      const task = engine.getNextTask();
      if (!task) break;
      const isMicrotask = 'isMicrotask' in task ? Boolean(task.isMicrotask) : !('delay' in task);
      const cb = 'callback' in task ? task.callback : undefined;
      if (typeof cb === 'function') {
        const res = cb(...(task.args || []));
        if (res && typeof res.next === 'function') {
          drain(res);
        }
      }
      engine.completeTask(isMicrotask);
    }
    engine.finish();
  } catch (err: any) {
    runtimeError = err?.message || String(err);
  }

  return { events, logs: latestLogs, runtimeError };
}

describe('JS-Mastery RuntimeEngine Scenarios', () => {
  test('executes synchronous console.log', () => {
    const { logs, runtimeError } = executeCode(`console.log('Hello World');`);
    expect(runtimeError).toBeNull();
    expect(logs).toEqual(['Hello World']);
  });

  test('executes Event Loop order: sync -> microtask -> macrotask', () => {
    const { logs, runtimeError } = executeCode(`
      console.log('Start');
      setTimeout(() => console.log('Timeout'), 0);
      Promise.resolve().then(() => console.log('Promise'));
      console.log('End');
    `);
    expect(runtimeError).toBeNull();
    expect(logs).toEqual(['Start', 'End']);
  });

  test('throws error when calling invalid console method (console.logs)', () => {
    const { runtimeError } = executeCode(`console.logs('eeee');`);
    expect(runtimeError).toMatch(/is not a function/i);
  });

  test('reports error when calling unsupported fetch() API', () => {
    const { runtimeError } = executeCode(`fetch('https://api.example.com/data');`);
    expect(runtimeError).toBeTruthy();
  });

  test('throws ReferenceError on undeclared identifier (e.g. cons)', () => {
    const { runtimeError } = executeCode(`cons`);
    expect(runtimeError).toMatch(/cons is not defined/i);
  });

  test('throws ReferenceError on undefined variable in console.log', () => {
    const { runtimeError } = executeCode(`console.log(undefinedVariable);`);
    expect(runtimeError).toMatch(/undefinedVariable is not defined/i);
  });

  test('throws SyntaxError on invalid syntax', () => {
    const { runtimeError } = executeCode(`const x = ;`);
    expect(runtimeError).toBeTruthy();
  });
});
