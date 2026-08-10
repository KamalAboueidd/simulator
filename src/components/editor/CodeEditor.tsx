'use client';

import React from 'react';
import Editor, { useMonaco } from '@monaco-editor/react';
import { useTheme } from 'next-themes';

interface CodeEditorProps {
  value: string;
  onChange: (value: string | undefined) => void;
  highlightLine?: number | null;
}

export default function CodeEditor({ value, onChange, highlightLine }: CodeEditorProps) {
  const monaco = useMonaco();
  const { theme } = useTheme();
  const editorRef = React.useRef<any>(null);
  const decorationsRef = React.useRef<string[]>([]);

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
      
      if (highlightLine) {
        decorationsRef.current = editor.deltaDecorations(
          decorationsRef.current,
          [
            {
              range: new monaco.Range(highlightLine, 1, highlightLine, 1),
              options: {
                isWholeLine: true,
                className: 'bg-emerald-500/20 border-l-2 border-emerald-500',
              },
            },
          ]
        );
        editor.revealLineInCenterIfOutsideViewport(highlightLine);
      } else {
        decorationsRef.current = editor.deltaDecorations(decorationsRef.current, []);
      }
    }
  }, [highlightLine, monaco]);

  return (
    <div className="h-full w-full rounded-md overflow-hidden border border-[#222222]">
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
