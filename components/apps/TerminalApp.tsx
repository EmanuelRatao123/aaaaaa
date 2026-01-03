import React, { useState, useRef, useEffect } from 'react';

export const TerminalApp: React.FC = () => {
  const [history, setHistory] = useState<string[]>([
    "Skibidi OS [Version 1.0.0]",
    "(c) Skibidi Corp. All rights reserved.",
    "",
    "Type 'help' for commands.",
    ""
  ]);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView();
    inputRef.current?.focus();
  }, [history]);

  const handleCommand = (cmd: string) => {
    const args = cmd.trim().split(' ');
    const command = args[0].toLowerCase();

    let output: string[] = [];

    switch (command) {
      case 'help':
        output = [
          "Available commands:",
          "  help     - Show this help message",
          "  clear    - Clear the terminal",
          "  echo     - Print text",
          "  date     - Show current date",
          "  skibidi  - ???",
          "  whoami   - Display current user"
        ];
        break;
      case 'clear':
        setHistory([]);
        return;
      case 'echo':
        output = [args.slice(1).join(' ')];
        break;
      case 'date':
        output = [new Date().toString()];
        break;
      case 'whoami':
        output = ['root@skibidi-os'];
        break;
      case 'skibidi':
        output = ['DOP DOP DOP YES YES YES 🚽'];
        break;
      case '':
        break;
      default:
        output = [`Command not found: ${command}`];
    }

    setHistory(prev => [...prev, `root@skibidi-os:~$ ${cmd}`, ...output]);
  };

  return (
    <div 
      className="h-full bg-black text-green-500 font-mono text-sm p-4 overflow-y-auto"
      onClick={() => inputRef.current?.focus()}
    >
      {history.map((line, i) => (
        <div key={i} className="whitespace-pre-wrap mb-1">{line}</div>
      ))}
      <div className="flex">
        <span className="mr-2">root@skibidi-os:~$</span>
        <form 
          className="flex-1"
          onSubmit={(e) => {
            e.preventDefault();
            handleCommand(input);
            setInput('');
          }}
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-green-500"
            autoComplete="off"
          />
        </form>
      </div>
      <div ref={bottomRef} />
    </div>
  );
};