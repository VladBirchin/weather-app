#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');

const filesToRemove = [
  'config/env.ts',
  'node_modules',
  '.expo',
  'dist',
  'web-build',
];

const filesToReset = [
  'package-lock.json',
  'yarn.lock',
];

console.log('Starting project reset...');

filesToRemove.forEach(file => {
  const filePath = path.join(projectRoot, file);
  if (fs.existsSync(filePath)) {
    if (fs.lstatSync(filePath).isDirectory()) {
      fs.rmSync(filePath, { recursive: true, force: true });
      console.log(`Removed directory: ${file}`);
    } else {
      fs.unlinkSync(filePath);
      console.log(`Removed file: ${file}`);
    }
  }
});

filesToReset.forEach(file => {
  const filePath = path.join(projectRoot, file);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    console.log(`Removed file: ${file}`);
  }
});

console.log('Project reset completed!');
console.log('Next steps:');
console.log('1. Run: npm install');
console.log('2. Copy config/env.example.ts to config/env.ts');
console.log('3. Fill in your API keys in config/env.ts');
console.log('4. Run: npm start');
