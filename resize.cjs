const fs = require('fs');
const path = './src/App.tsx';
let code = fs.readFileSync(path, 'utf-8');

// replace max-w-[950px] with max-w-[1100px]
code = code.replace(/max-w-\[950px\]/g, 'max-w-[1100px]');

// replace min-h-[700px] with min-h-[800px]
code = code.replace(/min-h-\[700px\]/g, 'min-h-[800px]');

// screen wrapper height
code = code.replace(/flex-grow w-full md:w-auto h-\[400px\] md:h-\[380px\]/g, 'flex-grow w-full md:w-[700px] h-[480px] md:h-[480px]');

// left and right buttons wrapper height (and all internal h-[320px])
code = code.replace(/h-\[320px\]/g, 'h-[400px]');

// left buttons
// replace gap-5 with gap-6
code = code.replace(/flex-col md:flex-row items-center justify-center gap-5/g, 'flex-col md:flex-row items-center justify-center gap-[40px]');

fs.writeFileSync(path, code);
console.log('done');
