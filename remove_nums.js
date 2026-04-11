const fs = require('fs');

['index.html'].forEach(f => {
  let c = fs.readFileSync(f, 'utf8');
  
  // Nav Links
  c = c.replace(/\/\/\s*01\.\s*/g, '');
  c = c.replace(/\/\/\s*02\.\s*/g, '');
  c = c.replace(/\/\/\s*03\.\s*/g, '');
  c = c.replace(/\/\/\s*04\.\s*/g, '');

  // Main Headers
  c = c.replace(/<span class="text-brand-accent-blue font-mono text-2xl md:text-3xl">01\.<\/span>\s*/g, '');
  c = c.replace(/<span class="num">02\.<\/span>\s*/g, '');
  c = c.replace(/<span class="text-brand-accent-blue font-mono text-2xl">03\.<\/span>\s*/g, '');
  c = c.replace(/<span class="text-brand-accent-blue font-mono text-2xl md:text-3xl">04\.<\/span>\s*/g, '');
  
  fs.writeFileSync(f, c);
});
