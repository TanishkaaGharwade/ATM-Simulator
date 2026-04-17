import fs from 'fs';

let code = fs.readFileSync('src/App.tsx', 'utf-8');

const map = {
  'text-xs': 'text-lg',
  'text-sm': 'text-xl',
  'text-base': 'text-2xl',
  'text-lg': 'text-3xl',
  'text-xl': 'text-4xl',
  'text-2xl': 'text-5xl',
  'text-3xl': 'text-6xl',
  'text-4xl': 'text-7xl',
  'text-5xl': 'text-8xl',
  'text-6xl': 'text-9xl'
};

// Use a regex to match these exactly as full words, to prevent re-matching
// (Wait, doing them all at once safely)
const keys = Object.keys(map).join('|');
const regex = new RegExp(`\\b(${keys})\\b`, 'g');

code = code.replace(regex, (match) => {
  return map[match];
});

// Since the keypad buttons might overflow with text-4xl in a 40h box, let's add leading-none
code = code.replace(/className="(w-\[60px\] h-\[40px\].*?)"/g, 'className="$1 leading-none"');
code = code.replace(/className="(col-span-3 w-full h-\[40px\].*?)"/g, 'className="$1 leading-none"');


fs.writeFileSync('src/App.tsx', code);
console.log('Fonts increased ~1.5x');
