import fs from 'fs';

let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Reverse fix brackets (CARD READER specific)
code = code.replace(/text-base text-\[#95a5a6\] mb-2 font-bold tracking-widest text-\[#7f8c8d\]/g, 'text-[0.6rem] text-[#95a5a6] mb-2 font-bold tracking-widest text-[#7f8c8d]');

// Any other 'text-base' or 'text-lg' must be from fix-bracket-fonts since bump-fonts pushed all others higher
code = code.replace(/\btext-base\b/g, 'text-[10px]');
code = code.replace(/\btext-lg\b/g, 'text-[0.75rem]');

// Reverse font mapping
const reverseMap = {
  'text-xl': 'text-sm',
  'text-2xl': 'text-base',
  'text-3xl': 'text-lg',
  'text-4xl': 'text-xl',
  'text-5xl': 'text-2xl',
  'text-6xl': 'text-3xl',
  'text-7xl': 'text-4xl',
  'text-8xl': 'text-5xl',
  'text-9xl': 'text-6xl',
};

const keys = Object.keys(reverseMap);
const regex = new RegExp(`\\b(${keys.join('|')})\\b`, 'g');

code = code.replace(regex, (match) => {
  return reverseMap[match];
});

// Revert leading-none that we added to keypad buttons
code = code.replace(/ className="(w-\[60px\] h-\[40px\].*?) leading-none"/g, ' className="$1"');
code = code.replace(/ className="(col-span-3 w-full h-\[40px\].*?) leading-none"/g, ' className="$1"');

// Restore original Sidebar Actions EXACTLY
const newSidebarLeft = `  const SidebarActionLeft = ({ text, subtext }: { text: string, subtext?: string }) => (
    <div className="flex items-center group-hover:text-white transition-colors duration-200 justify-between w-[140px] w-[180px]">
      <div className="text-2xl flex items-center justify-start w-5 text-text-primary">◀</div>
      <div className="flex flex-col text-left flex-1 ml-1 ml-3">
         <span className="text-lg tracking-wide text-white uppercase font-bold">{text}</span>
         {subtext && <span className="text-base opacity-90 text-text-primary tracking-wide mt-0.5">{subtext}</span>}
      </div>
    </div>
  );`;

const newSidebarRight = `  const SidebarActionRight = ({ text, subtext, isCancel = false }: { text: string, subtext?: string, isCancel?: boolean }) => (
    <div className="flex items-center group-hover:text-white transition-colors duration-200 justify-between w-[140px] w-[180px]">
      <div className={\`flex flex-col text-left flex-1 pl-2 pl-4 \${isCancel ? 'text-[#ff4757]' : 'text-white'}\`}>
         <span className="text-lg tracking-wide uppercase font-bold">{text}</span>
         {subtext && <span className={\`text-base opacity-90 tracking-wide mt-0.5 \${isCancel ? '' : 'text-text-primary'}\`}>{subtext}</span>}
      </div>
      <div className={\`text-2xl flex items-center justify-end w-5 mr-1 mr-0 \${isCancel ? 'text-[#ff4757]' : 'text-text-primary'}\`}>▶</div>
    </div>
  );`;

// The sidebar was edited to have "w-full" and "text-5xl" and "leading-none"
code = code.replace(
  /const SidebarActionLeft = \(\s*\{\s*text,\s*subtext.*?\).*?w-full.*?◀.*?<\/div>\n.*?<\/div>\n.*?<\/div>\n  \);/s,
  newSidebarLeft
);

code = code.replace(
  /const SidebarActionRight = \(\s*\{\s*text,\s*subtext,\s*isCancel = false.*?\).*?w-full.*?▶.*?<\/div>\n.*?<\/div>\n  \);/s,
  newSidebarRight
);

fs.writeFileSync('src/App.tsx', code);
console.log('Reverted changes successfully!');
