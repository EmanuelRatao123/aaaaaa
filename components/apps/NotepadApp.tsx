import React, { useState } from 'react';

export const NotepadApp: React.FC = () => {
  const [text, setText] = useState('Welcome to Rizz Notes.\n\nStart typing your manifestos here...');

  return (
    <div className="h-full flex flex-col bg-[#fff9c4] text-slate-800">
      <textarea 
        className="flex-1 w-full h-full bg-transparent p-4 resize-none outline-none font-mono text-sm"
        value={text}
        onChange={(e) => setText(e.target.value)}
        spellCheck={false}
      />
      <div className="h-6 bg-[#f0f4c3] border-t border-[#e6ee9c] px-2 flex items-center justify-end text-xs text-slate-500">
        {text.length} chars
      </div>
    </div>
  );
};