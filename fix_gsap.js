const fs = require('fs');

['index.html', 'projects.html', 'hobbies.html'].forEach(f => {
  let c = fs.readFileSync(f, 'utf8');
  c = c.replace(/<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/gsap\/\d+\.\d+\.\d+\/gsap\.min\.js" defer><\/script>/g, '<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>');
  c = c.replace(/<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/gsap\/\d+\.\d+\.\d+\/ScrollTrigger\.min\.js" defer><\/script>/g, '<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>');
  fs.writeFileSync(f, c);
  console.log('Fixed', f);
});
