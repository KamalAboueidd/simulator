'use client';

import React from 'react';
import Editor, { useMonaco } from '@monaco-editor/react';
import { useTheme } from 'next-themes';

interface CodeEditorProps {
  value: string;
  onChange: (value: string | undefined) => void;
}

export default function CodeEditor({ value, onChange }: CodeEditorProps) {
  const monaco = useMonaco();
  const { theme } = useTheme();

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

  return (
    <div className="h-full w-full rounded-md overflow-hidden border border-[#222222]">
      <Editor
        height="100%"
        defaultLanguage="javascript"
        value={value}
        onChange={onChange}
        theme="vs-dark"
        options={{
          fontFamily: 'var(--font-geist-mono), monospace',
          fontSize: 14,
          minimap: { enabled: false },
          lineHeight: 24,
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
