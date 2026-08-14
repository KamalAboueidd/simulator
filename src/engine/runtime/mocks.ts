export function createMocks(engineApi: any) {
  // --- Console Mock ---
  const consoleMock = {
    log: (...args: any[]) => {
      engineApi.log(args);
    },
    error: (...args: any[]) => {
      engineApi.error(args);
    },
    warn: (...args: any[]) => {
      engineApi.warn(args);
    }
  };

  // --- setTimeout Mock ---
  const setTimeoutMock = (callback: Function, delay: number = 0, ...args: any[]) => {
    const id = engineApi.registerTimer(delay, () => callback(...args));
    return id;
  };

  const clearTimeoutMock = (id: number) => {
    engineApi.clearTimer(id);
  };

  // --- Promise Mock ---
  // A simple synchronous-state Promise polyfill that delegates async tasks to our custom microtask queue.
  enum PromiseState { PENDING, FULFILLED, REJECTED }

  class PromiseMock {
    private state: PromiseState = PromiseState.PENDING;
    private value: any = undefined;
    private handlers: { onFulfilled?: Function, onRejected?: Function, resolve: Function, reject: Function }[] = [];

    constructor(executor: (resolve: (value?: any) => void, reject: (reason?: any) => void) => void) {
      const resolve = (val: any) => {
        if (this.state !== PromiseState.PENDING) return;
        
        if (val instanceof PromiseMock) {
           val.then(resolve, reject);
           return;
        }

        this.state = PromiseState.FULFILLED;
        this.value = val;
        this.handlers.forEach(this.handle.bind(this));
        this.handlers = [];
      };

      const reject = (reason: any) => {
        if (this.state !== PromiseState.PENDING) return;
        this.state = PromiseState.REJECTED;
        this.value = reason;
        this.handlers.forEach(this.handle.bind(this));
        this.handlers = [];
      };

      try {
        executor(resolve, reject);
      } catch (err) {
        reject(err);
      }
    }

    private handle(handler: any) {
      if (this.state === PromiseState.PENDING) {
        this.handlers.push(handler);
      } else {
        engineApi.enqueueMicrotask(() => {
          const cb = this.state === PromiseState.FULFILLED ? handler.onFulfilled : handler.onRejected;
          if (!cb) {
            if (this.state === PromiseState.FULFILLED) {
              handler.resolve(this.value);
            } else {
              handler.reject(this.value);
            }
            return;
          }
          try {
            const ret = cb(this.value);
            handler.resolve(ret);
          } catch (e) {
            handler.reject(e);
          }
        }, `Promise callback`);
      }
    }

    then(onFulfilled?: Function, onRejected?: Function) {
      return new PromiseMock((resolve, reject) => {
        this.handle({ onFulfilled, onRejected, resolve, reject });
      });
    }

    catch(onRejected: Function) {
      return this.then(undefined, onRejected);
    }
    
    finally(onFinally: Function) {
      return this.then(
        (val: any) => PromiseMock.resolve(onFinally()).then(() => val),
        (err: any) => PromiseMock.resolve(onFinally()).then(() => { throw err; })
      );
    }

    static resolve(value?: any) {
      return new PromiseMock(resolve => resolve(value));
    }

    static reject(reason?: any) {
      return new PromiseMock((resolve, reject) => reject(reason));
    }
    
    static all(promises: any[]) {
      return new PromiseMock((resolve, reject) => {
        let count = 0;
        const results: any[] = [];
        if (promises.length === 0) resolve(results);
        promises.forEach((p, i) => {
           PromiseMock.resolve(p).then((val: any) => {
             results[i] = val;
             count++;
             if (count === promises.length) resolve(results);
           }).catch(reject);
        });
      });
    }
  }

  return {
    console: consoleMock,
    setTimeout: setTimeoutMock,
    clearTimeout: clearTimeoutMock,
    Promise: PromiseMock,
    structuredClone: typeof structuredClone !== 'undefined' ? structuredClone : (val: any) => JSON.parse(JSON.stringify(val)),
  };
}
