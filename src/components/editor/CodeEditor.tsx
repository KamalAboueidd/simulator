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
        inherit: true,
        rules: [],
        colors: {
          'editor.background': '#000000',
          'editor.lineHighlightBackground': '#111111',
          'editorLineNumber.foreground': '#333333',
          'editorIndentGuide.background': '#222222',
        },
      });
      monaco.editor.defineTheme('geist-light', {
        base: 'vs',
        inherit: true,
        rules: [],
        colors: {
          'editor.background': '#ffffff',
          'editor.lineHighlightBackground': '#f5f5f5',
          'editorLineNumber.foreground': '#cccccc',
          'editorIndentGuide.background': '#e5e5e5',
        },
      });
      monaco.editor.setTheme(theme === 'light' ? 'geist-light' : 'geist-dark');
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
            className: 'bg-emerald-500/10 border-l-2 border-emerald-500',
          },
        };
        
        // Exact block highlight if endLine/endColumn are present
        const blockDeco = (highlightLoc.endLine && highlightLoc.endColumn) ? {
          range: new monaco.Range(highlightLoc.line, highlightLoc.column + 1, highlightLoc.endLine, highlightLoc.endColumn + 1),
          options: {
            className: 'bg-emerald-500/30 rounded-sm',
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
    <div className="h-full w-full rounded-md overflow-hidden bg-transparent">
      <Editor
        height="100%"
        defaultLanguage="javascript"
        value={value}
        onChange={onChange}
        theme="vs-dark"
        onMount={(editor) => {
          editorRef.current = editor;
        }}
        options={{
          fontFamily: 'var(--font-geist-mono), monospace',
          fontSize: 12,
          minimap: { enabled: false },
          lineHeight: 20,
          padding: { top: 16, bottom: 16 },
          scrollBeyondLastLine: false,
          smoothScrolling: true,
          cursorBlinking: 'smooth',
          renderLineHighlight: 'all',
        }}
      />
    </div>
  );
}
