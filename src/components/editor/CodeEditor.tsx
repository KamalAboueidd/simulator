'use client';

import React from 'react';
import Editor, { useMonaco } from '@monaco-editor/react';
import { useTheme } from 'next-themes';

import { SourceLocation } from '@/types/engine';

interface CodeEditorProps {
  value: string;
  onChange: (value: string | undefined) => void;
  highlightLoc?: SourceLocation | null;
}

export default function CodeEditor({ value, onChange, highlightLoc }: CodeEditorProps) {
  const monaco = useMonaco();
  const { theme } = useTheme();
  const editorRef = React.useRef<any>(null);
  const decorationsRef = React.useRef<string[]>([]);

  React.useEffect(() => {
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      // Suppress Monaco editor cancelation errors to prevent Next.js error overlays
      if (
        event.reason && 
        event.reason.type === 'cancelation' && 
        event.reason.msg === 'operation is manually canceled'
      ) {
        event.preventDefault();
      }
    };
    
    window.addEventListener('unhandledrejection', handleUnhandledRejection);
    return () => window.removeEventListener('unhandledrejection', handleUnhandledRejection);
  }, []);

  React.useEffect(() => {
    if (monaco) {
      monaco.editor.defineTheme('geist-dark', {
        base: 'vs-dark',
        inherit: false,
        rules: [
          { token: '', foreground: 'FFFFFF' },
          { token: 'keyword', foreground: 'FFFFFF', fontStyle: 'bold' },
          { token: 'string', foreground: 'F7DF1E' },
          { token: 'number', foreground: 'F7DF1E' },
          { token: 'comment', foreground: 'A3A3A3' },
          { token: 'delimiter', foreground: 'A3A3A3' },
        ],
        colors: {
          'editor.background': '#0a0a0a',
          'editor.foreground': '#FFFFFF',
          'editor.lineHighlightBackground': '#141414',
          'editorLineNumber.foreground': '#A3A3A3',
          'editorLineNumber.activeForeground': '#F7DF1E',
          'editorIndentGuide.background': '#262626',
        },
      });
      monaco.editor.defineTheme('geist-light', {
        base: 'vs',
        inherit: false,
        rules: [
          { token: '', foreground: '000000' },
          { token: 'keyword', foreground: '000000', fontStyle: 'bold' },
          { token: 'string', foreground: '525252' },
          { token: 'number', foreground: '525252' },
          { token: 'comment', foreground: '525252' },
          { token: 'delimiter', foreground: '525252' },
        ],
        colors: {
          'editor.background': '#FAFAFA',
          'editor.foreground': '#000000',
          'editor.lineHighlightBackground': '#F0F0F0',
          'editorLineNumber.foreground': '#525252',
          'editorLineNumber.activeForeground': '#000000',
          'editorIndentGuide.background': '#E5E5E5',
        },
      });
      monaco.editor.setTheme('geist-dark');
    }
  }, [monaco, theme]);

  React.useEffect(() => {
    if (editorRef.current && monaco) {
      const editor = editorRef.current;
      
      if (highlightLoc) {
        // Line-level highlight
        const lineDeco = {
          range: new monaco.Range(highlightLoc.line, 1, highlightLoc.line, 1),
          options: {
            isWholeLine: true,
            className: 'monaco-active-line-highlight',
          },
        };
        
        // Exact block highlight if endLine/endColumn are present
        const blockDeco = (highlightLoc.endLine && highlightLoc.endColumn) ? {
          range: new monaco.Range(highlightLoc.line, highlightLoc.column + 1, highlightLoc.endLine, highlightLoc.endColumn + 1),
          options: {
            className: 'monaco-active-block-highlight',
          },
        } : null;

        decorationsRef.current = editor.deltaDecorations(
          decorationsRef.current,
          blockDeco ? [lineDeco, blockDeco] : [lineDeco]
        );
        editor.revealLineInCenterIfOutsideViewport(highlightLoc.line);
      } else {
        decorationsRef.current = editor.deltaDecorations(decorationsRef.current, []);
      }
    }
  }, [highlightLoc, monaco]);

  return (
    <div className="relative h-full w-full rounded-md overflow-hidden bg-transparent">
      {!value && (
        <div className="pointer-events-none absolute top-4 left-[62px] z-10 font-mono text-[15px] font-medium text-[var(--text-muted)] opacity-60 select-none">
          // Write your JavaScript code here...
        </div>
      )}
      <Editor
        height="100%"
        defaultLanguage="javascript"
        value={value}
        onChange={onChange}
        theme="vs-dark"
        loading={<div className="h-full w-full bg-[var(--surface)]" />}
        onMount={(editor) => {
          editorRef.current = editor;
        }}
        options={{
          fontFamily: 'var(--font-geist-mono), monospace',
          fontSize: 15,
          fontWeight: '500',
          minimap: { enabled: false },
          lineHeight: 26,
          padding: { top: 16, bottom: 16 },
          scrollBeyondLastLine: false,
          smoothScrolling: true,
          cursorBlinking: 'smooth',
          renderLineHighlight: 'all',
          guides: { indentation: true },
        }}
      />
    </div>
  );
}
