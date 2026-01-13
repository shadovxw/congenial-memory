"use client";

import React, { useRef, useState } from "react";
import Editor from "@monaco-editor/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Save, RotateCcw, CheckCircle2 } from "lucide-react";
import { CODE_SNIPPETS } from "@/lib/constants";

export default function PythonEditor() {
  const [code, setCode] = useState(CODE_SNIPPETS.python);
  const editorRef = useRef<any>(null);

  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor;
  };

  const handleRunCode = async () => {
    // In the future, this will call your 'executeCode' API
    console.log("Executing:", code);
  };

  return (
    <Card className="border-2 border-zinc-800 bg-zinc-950 overflow-hidden shadow-2xl">
      <CardHeader className="flex flex-row items-center justify-between border-b border-zinc-900 bg-zinc-900/50 py-3">
        <div className="flex items-center gap-4">
          <CardTitle className="text-sm font-mono text-blue-500 tracking-widest uppercase">
            gesture_logic.py
          </CardTitle>
          <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-mono">
            <CheckCircle2 size={12} className="text-green-500" />
            SYNTAX VALID
          </div>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" className="text-zinc-400 hover:text-white" onClick={() => setCode(CODE_SNIPPETS.python)}>
            <RotateCcw size={14} className="mr-2" /> Reset
          </Button>
          <Button size="sm" variant="secondary" className="bg-zinc-800 hover:bg-zinc-700 text-white">
            <Save size={14} className="mr-2" /> Save
          </Button>
          <Button size="sm" variant="default" className="bg-blue-600 hover:bg-blue-500" onClick={handleRunCode}>
            <Play size={14} className="mr-2" /> Run
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        <Editor
          height="70vh"
          defaultLanguage="python"
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || "")}
          onMount={handleEditorDidMount}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: "on",
            roundedSelection: true,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 20 },
          }}
        />
      </CardContent>
    </Card>
  );
}