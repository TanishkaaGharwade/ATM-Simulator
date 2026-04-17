import fs from 'fs';
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const fontIncrements = {
  'xs': 'lg',
  'sm': 'xl',
  'base': '2xl',
  'lg': '3xl',
  'xl': '4xl',
  '2xl': '5xl',
  '3xl': '6xl',
  '4xl': '7xl',
  '5xl': '8xl',
  '6xl': '9xl',
  '7xl': '9xl',
  '[10px]': 'base',
  '[0.75rem]': 'lg'
};

code = code.replace(/\btext-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|\[10px\]|\[0\.75rem\])\b/g, (match, size) => {
  if (fontIncrements[size]) {
    return `text-${fontIncrements[size]}`;
  }
  return match;
});

// also fix standard width of buttons if they get too big or need adjustment? Well we'll just bump fonts first and see.

fs.writeFileSync('src/App.tsx', code);
console.log('Fonts increased 1.5x');
