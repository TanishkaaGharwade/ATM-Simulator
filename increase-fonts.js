import fs from 'fs';

let code = fs.readFileSync('src/App.tsx', 'utf-8');

const fontIncrements = {
  'xs': 'sm',
  'sm': 'base',
  'base': 'lg',
  'lg': 'xl',
  'xl': '2xl',
  '2xl': '3xl',
  '3xl': '4xl',
  '4xl': '5xl',
  '5xl': '6xl',
  '6xl': '7xl',
  '[0.6rem]': '[0.75rem]',
  '[0.7rem]': 'sm',
  '[10px]': 'xs',
  '[12px]': 'sm',
  '[13px]': 'base',
  '[64px]': '[80px]'
};

code = code.replace(/\btext-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|\[[0-9a-z.]+\])\b/g, (match, size) => {
  if (fontIncrements[size]) {
    return `text-${fontIncrements[size]}`;
  }
  return match;
});

// Since the "text-xs text-[13px]" pattern exists in SidebarAction, the double-bump will make it "text-sm text-base", which is fine (text-base wins).

fs.writeFileSync('src/App.tsx', code);
console.log('Font sizes bumped!');
