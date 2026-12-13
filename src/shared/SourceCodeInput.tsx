import React, { useEffect, useRef, useState } from "react";
import MonacoEditor, { monaco } from "react-monaco-editor";

import type { Range } from "../types";

interface SourceCodeInputProps {
  code: string;
  language: string;
  ranges: Range[];
  setCode: (code: string) => void;
}

type Monaco = typeof monaco;

const options = {
  automaticLayout: false,
  codeLens: false,
  minimap: { enabled: false },
  occurrencesHighlight: false,
  quickSuggestions: false,
  scrollBeyondLastLine: true,
  selectionHighlight: false,
  suggestOnTriggerCharacters: false,
};

export const SourceCodeInput: React.FC<SourceCodeInputProps> = ({
  code,
  language,
  ranges,
  setCode,
}) => {
  const [value, setValue] = useState<string>(code);
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor>();

  const onChange = (val: string) => {
    setValue(val);
  };
  const editorDidMount = (
    editor: monaco.editor.IStandaloneCodeEditor,
    monaco: Monaco,
  ) => {
    editorRef.current = editor;
    monaco.languages.typescript.typescriptDefaults.setDiagnosticsOptions({
      noSemanticValidation: true,
      noSyntaxValidation: true,
      noSuggestionDiagnostics: true,
    });
  };

  useEffect(() => {
    setValue(code);
  }, [code]);

  useEffect(() => {
    const timeoutId = setTimeout(() => setCode(value), 1000);
    return () => clearTimeout(timeoutId);
  }, [value, setCode]);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor || !ranges || ranges.length === 0) {
      return;
    }

    const ids = editor.deltaDecorations(
      [],
      ranges.map((range) => ({
        range: new monaco.Range(
          range.start.line,
          range.start.column,
          range.end.line,
          range.end.column,
        ),
        options: { inlineClassName: "bg-cyan-800" },
      })),
    );
    return () => {
      editor.deltaDecorations(ids, []);
    };
  }, [ranges]);

  return (
    <>
      <div className="font-bold flex items-center my-2">Source Code:</div>
      <MonacoEditor
        height="600"
        editorDidMount={editorDidMount}
        language={language}
        onChange={onChange}
        options={options}
        theme="vs-dark"
        value={value}
      />
    </>
  );
};
