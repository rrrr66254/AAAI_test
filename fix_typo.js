const fs = require('fs');
let content = fs.readFileSync('aaai_2027_sign_language_proposal.md', 'utf8');
content = content.replace(/RISK ASSERNNENT/g, 'RISK ASSESSMENT');
fs.writeFileSync('aaai_2027_sign_language_proposal.md', content);
