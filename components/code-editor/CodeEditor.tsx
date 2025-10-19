import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Play, Square, RotateCcw, Copy, Download, Settings, Maximize2 } from "lucide-react";
import Editor from '@monaco-editor/react';
import { useTheme } from "next-themes";

const initialCode = {
  javascript: `// Welcome to Monaco Code Editor!
// Write your JavaScript code here and click Run

function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log("Fibonacci sequence:");
for (let i = 0; i < 10; i++) {
  console.log(\`F(\${i}) = \${fibonacci(i)}\`);
}`,
  
  typescript: `// TypeScript with full IntelliSense support
// Execution will treat this as JavaScript

interface User {
  name: string;
  age: number;
  email?: string;
}

const users: User[] = [
  { name: "Alice", age: 30, email: "alice@example.com" },
  { name: "Bob", age: 25 },
  { name: "Charlie", age: 35, email: "charlie@example.com" }
];

console.log("Users over 28:");
users
  .filter((user: User) => user.age > 28)
  .forEach((user: User) => {
    console.log(\`\${user.name} is \${user.age} years old\`);
    if (user.email) {
      console.log(\`Email: \${user.email}\`);
    }
  });`,

  python: `# Python (syntax highlighting only)
# Live execution is only available for JavaScript/TypeScript

def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

def main():
    print("Fibonacci sequence:")
    for i in range(10):
        print(f"F({i}) = {fibonacci(i)}")

if __name__ == "__main__":
    main()`,

  java: `// Java (syntax highlighting only)
// Live execution is only available for JavaScript/TypeScript

public class CodeEditor {
    public static void main(String[] args) {
        System.out.println("Hello from Monaco Editor!");
        
        for (int i = 0; i < 10; i++) {
            System.out.println("Fibonacci(" + i + ") = " + fibonacci(i));
        }
    }
    
    public static int fibonacci(int n) {
        if (n <= 1) return n;
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
}`,

  cpp: `// C++ (syntax highlighting only)
// Live execution is only available for JavaScript/TypeScript

#include <iostream>
#include <vector>

int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main() {
    std::cout << "Fibonacci sequence:" << std::endl;
    
    for (int i = 0; i < 10; i++) {
        std::cout << "F(" << i << ") = " << fibonacci(i) << std::endl;
    }
    
    return 0;
}`
};

export const CodeEditor = () => {
  const [code, setCode] = useState(initialCode.javascript);
  const [language, setLanguage] = useState("javascript");
  const [output, setOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const editorRef = useRef<any>(null);
  const { theme } = useTheme();

  const supportedLanguages = [
    { value: 'javascript', label: 'JavaScript', executable: true },
    { value: 'typescript', label: 'TypeScript', executable: true },
    { value: 'python', label: 'Python', executable: false },
    { value: 'java', label: 'Java', executable: false },
    { value: 'cpp', label: 'C++', executable: false },
    { value: 'csharp', label: 'C#', executable: false },
    { value: 'php', label: 'PHP', executable: false },
    { value: 'go', label: 'Go', executable: false },
    { value: 'rust', label: 'Rust', executable: false },
    { value: 'html', label: 'HTML', executable: false },
    { value: 'css', label: 'CSS', executable: false },
    { value: 'json', label: 'JSON', executable: false },
    { value: 'sql', label: 'SQL', executable: false },
  ];

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage);
    if (newLanguage in initialCode) {
      setCode(initialCode[newLanguage as keyof typeof initialCode]);
    } else {
      const lang = supportedLanguages.find(l => l.value === newLanguage);
      const executable = lang?.executable ? "JavaScript/TypeScript" : "this browser environment";
      setCode(`// ${newLanguage.toUpperCase()} code here
// Note: Live execution is only available for ${executable === "this browser environment" ? "JavaScript/TypeScript in " + executable : executable}

console.log("Hello from ${lang?.label || newLanguage}!");`);
    }
    setOutput([]);
  };

  const executeCode = async () => {
    setIsRunning(true);
    setOutput([]);

    const currentLang = supportedLanguages.find(l => l.value === language);
    if (!currentLang?.executable) {
      setOutput([
        `⚠️ Code execution is only supported for JavaScript and TypeScript.`, 
        `📝 This editor provides full syntax highlighting and IntelliSense for ${currentLang?.label || language.toUpperCase()}.`,
        `💡 Switch to JavaScript or TypeScript to run code in the browser.`
      ]);
      setIsRunning(false);
      return;
    }

    try {
      // Capture console output
      const originalLog = console.log;
      const originalError = console.error;
      const originalWarn = console.warn;
      const logs: string[] = [];

      console.log = (...args) => {
        logs.push('🟢 ' + args.map(String).join(' '));
        originalLog(...args);
      };

      console.error = (...args) => {
        logs.push('🔴 ' + args.map(String).join(' '));
        originalError(...args);
      };

      console.warn = (...args) => {
        logs.push('🟡 ' + args.map(String).join(' '));
        originalWarn(...args);
      };

      // Execute the code with proper error handling
      await new Promise((resolve) => {
        try {
          setTimeout(() => {
            try {
              // For TypeScript, we'll execute as JavaScript
              const codeToExecute = language === 'typescript' ? code : code;
              const result = eval(codeToExecute);
              if (result !== undefined && result !== null) {
                logs.push('📋 Return value: ' + String(result));
              }
              resolve(result);
            } catch (error) {
              logs.push('❌ Runtime Error: ' + (error as Error).message);
              resolve(null);
            }
          }, 100);
        } catch (error) {
          logs.push('❌ Execution Error: ' + (error as Error).message);
          resolve(null);
        }
      });

      // Restore console methods
      console.log = originalLog;
      console.error = originalError;
      console.warn = originalWarn;

      setOutput(logs.length > 0 ? logs : ['✅ Code executed successfully (no output)']);
    } catch (error) {
      setOutput(['❌ Fatal Error: ' + (error as Error).message]);
    }

    setIsRunning(false);
  };

  const clearOutput = () => {
    setOutput([]);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
  };

  const downloadCode = () => {
    const extensionMap: { [key: string]: string } = {
      javascript: 'js',
      typescript: 'ts',
      python: 'py',
      java: 'java',
      cpp: 'cpp',
      csharp: 'cs',
      php: 'php',
      go: 'go',
      rust: 'rs',
      html: 'html',
      css: 'css',
      json: 'json',
      sql: 'sql'
    };
    
    const extension = extensionMap[language] || language;
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code.${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const formatCode = () => {
    if (editorRef.current) {
      editorRef.current.getAction('editor.action.formatDocument').run();
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor;
  };

  return (
    <div className={`flex flex-col h-full ${isFullscreen ? 'fixed inset-0 z-50 bg-background' : ''}`}>
      {/* Header */}
      <div className="h-14 border-b border-border px-4 flex items-center justify-between bg-card">
        <div className="flex items-center space-x-4">
          <h1 className="text-lg font-semibold text-foreground">Monaco Code Editor</h1>
          
          <Select value={language} onValueChange={handleLanguageChange}>
            <SelectTrigger className="w-40 bg-card border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {supportedLanguages.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  <span className="flex items-center">
                    {lang.label}
                    {lang.executable && (
                      <span className="ml-2 text-xs bg-primary/20 text-primary px-1 rounded">
                        ▶
                      </span>
                    )}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            onClick={formatCode}
            variant="ghost"
            size="sm"
            className="h-8 hover:bg-accent"
          >
            <Settings className="w-4 h-4 mr-2" />
            Format
          </Button>

          <Button
            onClick={copyCode}
            variant="ghost"
            size="sm"
            className="h-8 hover:bg-accent"
          >
            <Copy className="w-4 h-4 mr-2" />
            Copy
          </Button>
          
          <Button
            onClick={downloadCode}
            variant="ghost"
            size="sm"
            className="h-8 hover:bg-accent"
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>

          <Button
            onClick={toggleFullscreen}
            variant="ghost"
            size="sm"
            className="h-8 hover:bg-accent"
          >
            <Maximize2 className="w-4 h-4" />
          </Button>

          <Separator orientation="vertical" className="h-6" />

          <Button
            onClick={executeCode}
            disabled={isRunning || !supportedLanguages.find(l => l.value === language)?.executable}
            size="sm"
            className="h-8 bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {isRunning ? (
              <Square className="w-4 h-4 mr-2" />
            ) : (
              <Play className="w-4 h-4 mr-2" />
            )}
            {isRunning ? 'Running...' : 'Run Code'}
          </Button>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Monaco Editor */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1">
            <Editor
              height="100%"
              language={language}
              value={code}
              onChange={(value) => setCode(value || '')}
              onMount={handleEditorDidMount}
              theme={theme === 'dark' ? 'vs-dark' : 'light'}
              options={{
                fontSize: 14,
                fontFamily: 'Monaco, "Cascadia Code", "Fira Code", Consolas, "Ubuntu Mono", monospace',
                fontLigatures: true,
                minimap: { enabled: true },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                bracketPairColorization: { enabled: true },
                suggestOnTriggerCharacters: true,
                acceptSuggestionOnCommitCharacter: true,
                acceptSuggestionOnEnter: 'on',
                autoIndent: 'full',
                colorDecorators: true,
                contextmenu: true,
                cursorBlinking: 'blink',
                dragAndDrop: true,
                folding: true,
                foldingHighlight: true,
                formatOnPaste: true,
                formatOnType: true,
                hover: { enabled: true },
                links: true,
                mouseWheelZoom: true,
                multiCursorModifier: 'ctrlCmd',
                quickSuggestions: {
                  other: true,
                  comments: true,
                  strings: true,
                },
                renderLineHighlight: 'all',
                renderWhitespace: 'boundary',
                smoothScrolling: true,
                tabCompletion: 'on',
                wordWrap: 'on',
              }}
            />
          </div>
        </div>

        {/* Output Panel */}
        <div className="w-80 border-l border-border flex flex-col bg-card">
          <div className="h-12 border-b border-border px-4 flex items-center justify-between">
            <span className="font-medium text-foreground">Output Console</span>
            <Button
              onClick={clearOutput}
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-accent"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
          
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-2">
              {output.length === 0 ? (
                <div className="text-muted-foreground text-sm">
                  {supportedLanguages.find(l => l.value === language)?.executable 
                    ? "Click \"Run Code\" to execute and see output..." 
                    : "Code execution is only available for JavaScript and TypeScript"}
                </div>
              ) : (
                output.map((line, index) => (
                  <div key={index} className="text-sm font-mono text-foreground whitespace-pre-wrap leading-relaxed">
                    {line}
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
};