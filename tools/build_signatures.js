// node tools/build_signatures.js  -> writes signatures/signature-light.html and signature-dark.html
const fs = require('fs'), path = require('path');
const L = require('../generator.js');
['light', 'dark'].forEach(t => {
  const html = L.wrapDocument(L.buildSignature(L.DEFAULTS, t), 'Email signature – ' + t);
  fs.writeFileSync(path.join(__dirname, '..', 'signatures', 'signature-' + t + '.html'), html);
});
console.log('signatures written');
