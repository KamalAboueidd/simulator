import * as t from '@babel/types';
import type { NodePath, Visitor } from '@babel/traverse';

/**
 * Creates a Babel plugin that injects `__Engine.step(...)` calls 
 * into the code to trace execution line-by-line and capture scope variables.
 */
export default function instrumentationPlugin() {
  return {
    visitor: {
      Statement(path: NodePath<t.Statement>) {
        // Skip statements we've already instrumented or statements we injected ourselves
        if (path.node.loc && !path.node.extra?.instrumented) {
          
          // Don't inject before block statements themselves, inject inside them.
          if (path.isBlockStatement()) return;

          // Don't inject inside our own injected code
          if (path.findParent(p => p.node.extra?.instrumented === true)) return;

          const loc = path.node.loc;
          const line = loc.start.line;
          
          // Collect safe variables in current scope
          const bindings = path.scope.getAllBindings();
          const safeVars: (t.ObjectProperty | t.ObjectMethod)[] = [];
          
          for (const name of Object.keys(bindings)) {
             // Use a try-catch wrapped getter to be absolutely safe against TDZ
             safeVars.push(
               t.objectMethod(
                 'get',
                 t.identifier(name),
                 [],
                 t.blockStatement([
                   t.tryStatement(
                     t.blockStatement([t.returnStatement(t.identifier(name))]),
                     t.catchClause(
                       null,
                       t.blockStatement([t.returnStatement(t.identifier('undefined'))])
                     )
                   )
                 ])
               )
             );
          }

          // Build __Engine.step(line, { var1, var2 })
          const stepCall = t.expressionStatement(
            t.callExpression(
              t.memberExpression(t.identifier('__Engine'), t.identifier('step')),
              [
                t.numericLiteral(line),
                t.objectExpression(safeVars)
              ]
            )
          );

          // Mark as instrumented to prevent infinite loops
          stepCall.extra = { instrumented: true };

          // Insert before the statement
          path.insertBefore(stepCall);
        }
      },
      
      // We also want to track function entries to push to the Call Stack
      Function(path: NodePath<t.Function>) {
        if (!path.node.body || path.node.body.type !== 'BlockStatement') return;
        
        let functionName = 'anonymous';
        if (path.node.type === 'FunctionDeclaration' && path.node.id) {
           functionName = path.node.id.name;
        } else if (path.parentPath.isVariableDeclarator() && path.parentPath.node.id.type === 'Identifier') {
           functionName = path.parentPath.node.id.name;
        } else if (path.parentPath.isObjectProperty() && path.parentPath.node.key.type === 'Identifier') {
           functionName = path.parentPath.node.key.name;
        }

        // Build __Engine.pushFrame('funcName')
        const pushCall = t.expressionStatement(
          t.callExpression(
            t.memberExpression(t.identifier('__Engine'), t.identifier('pushFrame')),
            [
               t.stringLiteral(functionName),
               t.numericLiteral(path.node.loc?.start.line || 1)
            ]
          )
        );
        pushCall.extra = { instrumented: true };
        
        // Build __Engine.popFrame()
        const popCall = t.expressionStatement(
          t.callExpression(
            t.memberExpression(t.identifier('__Engine'), t.identifier('popFrame')),
            []
          )
        );
        popCall.extra = { instrumented: true };

        // Insert push at the top of the function
        const bodyBlock = path.node.body as t.BlockStatement;
        bodyBlock.body.unshift(pushCall);

        // Wrap the rest in try/finally
        const tryFinally = t.tryStatement(
          t.blockStatement(bodyBlock.body.slice(1)), // everything except pushCall
          null, // no catch
          t.blockStatement([popCall]) // finally
        );
        tryFinally.extra = { instrumented: true };

        // Replace body
        bodyBlock.body = [pushCall, tryFinally];
      }
    }
  };
}
