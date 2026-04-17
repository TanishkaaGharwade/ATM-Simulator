import fs from 'fs';
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const fontMap = {
  'text-xs': 'text-sm',
  'text-sm': 'text-base',
  'text-base': 'text-lg',
  'text-lg': 'text-xl',
  'text-xl': 'text-2xl',
  'text-2xl': 'text-3xl',
  'text-3xl': 'text-4xl',
  'text-4xl': 'text-5xl',
  'text-5xl': 'text-6xl'
};

// Increment main font classes by exactly one tier
code = code.replace(/\b(text-xs|text-sm|text-base|text-lg|text-xl|text-2xl|text-3xl|text-4xl|text-5xl)\b/g, (match) => fontMap[match]);

// Increment micro text sizes manually
code = code.replace(/text-\[10px\]/g, 'text-xs');
code = code.replace(/text-\[0\.6rem\]/g, 'text-[0.7rem]');
code = code.replace(/text-\[12px\]/g, 'text-sm');
code = code.replace(/text-\[13px\]/g, 'text-base');

// Fix any leftover bad styling classes that may have existed from the very beginning (like double width declarations)
code = code.replace(/w-\[140px\] w-\[180px\]/g, 'w-[180px]');
code = code.replace(/ml-1 ml-3/g, 'ml-3');
code = code.replace(/pl-2 pl-4/g, 'pl-4');
code = code.replace(/w-5 mr-1 mr-0/g, 'w-5');

fs.writeFileSync('src/App.tsx', code);
console.log('Fonts increased 1 tier!');
