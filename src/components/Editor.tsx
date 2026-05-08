"use client";

import React, { useRef, useEffect } from 'react';
import { Editor as MonacoEditor, OnMount } from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import { useShaderStore } from '@/store/useShaderStore';

export const Editor = () => {
  const { code, setCode } = useShaderStore();
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);

  const handleEditorDidMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;

    // Custom theme for that futuristic look
    monaco.editor.defineTheme('shaderforge-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6272a4' },
        { token: 'keyword', foreground: '00f2ff' },
        { token: 'number', foreground: 'bd93f9' },
        { token: 'string', foreground: 'f1fa8c' },
        { token: 'type', foreground: '8be9fd', fontStyle: 'italic' },
        { token: 'delimiter', foreground: 'f8f8f2' },
      ],
      colors: {
        'editor.background': '#050508',
        'editor.foreground': '#f8fafc',
        'editorCursor.foreground': '#00f2ff',
        'editor.lineHighlightBackground': '#ffffff05',
        'editorLineNumber.foreground': '#ffffff20',
        'editorLineNumber.activeForeground': '#00f2ff',
        'editor.selectionBackground': '#00f2ff20',
        'editor.inactiveSelectionBackground': '#00f2ff10',
        'editor.border': '#ffffff10',
      },
    });

    monaco.editor.setTheme('shaderforge-dark');
  };

  return (
    <div className="w-full h-full relative border-r border-white/5 bg-[#050508]">
      <MonacoEditor
        height="100%"
        defaultLanguage="cpp" // Close enough to GLSL for basic highlighting
        theme="shaderforge-dark"
        value={code}
        onChange={(value) => setCode(value || "")}
        onMount={handleEditorDidMount}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: 'var(--font-geist-mono)',
          padding: { top: 20 },
          lineNumbers: 'on',
          roundedSelection: false,
          scrollBeyondLastLine: false,
          readOnly: false,
          automaticLayout: true,
          cursorSmoothCaretAnimation: "on",
          smoothScrolling: true,
        }}
      />
    </div>
  );
};
