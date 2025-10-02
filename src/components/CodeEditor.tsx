import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Play, Square, Save, Share2, MoreHorizontal, Sun, Moon } from "lucide-react";
import Editor from '@monaco-editor/react';

interface CodeEditorProps {
  initialCode?: string;
  onChange?: (code: string) => void;
}

export function CodeEditor({ initialCode, onChange }: CodeEditorProps = {}) {
  const defaultCode = `// Welcome to CodeWorlds! 
// Create your first interactive world

function setup() {
  createCanvas(400, 400);
  background(20, 20, 40);
}

function draw() {
  // Add your creative code here
  stroke(255);
  strokeWeight(2);
  
  let time = millis() * 0.001;
  
  for (let i = 0; i < 50; i++) {
    let x = width/2 + cos(time + i * 0.2) * (i * 2);
    let y = height/2 + sin(time + i * 0.2) * (i * 2);
    
    fill(100 + i * 3, 150 + sin(time + i) * 50, 255);
    circle(x, y, 10);
  }
}`;

  const [code, setCode] = useState(initialCode || defaultCode);
  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    const saved = localStorage.getItem('codeEditorTheme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    localStorage.setItem('codeEditorTheme', isDarkTheme ? 'dark' : 'light');
  }, [isDarkTheme]);

  const handleCodeChange = (newCode: string | undefined) => {
    const updatedCode = newCode || '';
    setCode(updatedCode);
    onChange?.(updatedCode);
  };

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  return (
    <div className="flex flex-col h-full bg-card border rounded-lg overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b bg-muted/20">
        <div className="flex items-center gap-3">
          <h3 className="font-medium">main.js</h3>
          <Badge variant="outline" className="text-xs">p5.js</Badge>
        </div>
        
        <div className="flex items-center gap-2">
          <Button size="sm" variant="ghost" onClick={toggleTheme}>
            {isDarkTheme ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
          <Button size="sm" className="gap-2">
            <Play className="size-3" />
            Run
          </Button>
          <Button size="sm" variant="outline">
            <Square className="size-3" />
          </Button>
          <Button size="sm" variant="ghost">
            <Save className="size-4" />
          </Button>
          <Button size="sm" variant="ghost">
            <Share2 className="size-4" />
          </Button>
          <Button size="sm" variant="ghost">
            <MoreHorizontal className="size-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          value={code}
          onChange={handleCodeChange}
          theme={isDarkTheme ? "vs-dark" : "light"}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            roundedSelection: false,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            insertSpaces: true,
            wordWrap: 'on',
            lineHeight: 22,
            fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
            padding: { top: 16, bottom: 16 }
          }}
        />
      </div>

      <div className="p-3 border-t bg-muted/10 text-xs text-muted-foreground flex items-center justify-between">
        <span>JavaScript • p5.js mode</span>
        <span>{isDarkTheme ? 'Dark' : 'Light'} Theme</span>
      </div>
    </div>
  );
}