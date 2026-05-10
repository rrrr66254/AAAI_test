const fs = require('fs');

let content = fs.readFileSync('aaai_2027_sign_language_proposal.md', 'utf8');

// Fix MD022 for specific remaining h3s
content = content.replace(/([^\n])\n(### DIRECTION.*?)\n([^\n])/g, '$1\n\n$2\n\n$3');
content = content.replace(/([^\n])\n(### 4\..*?)\n([^\n])/g, '$1\n\n$2\n\n$3');

// Fix MD036 Emphasis used instead of a heading
content = content.replace(/\*\*Sign Language Translation \(SLT\):\*\*/, '### Sign Language Translation (SLT)');
content = content.replace(/\*\*Continuous Sign Language Recognition \(CSLR\):\*\*/, '### Continuous Sign Language Recognition (CSLR)');

// MD026 Trailing punctuation
content = content.replace(/### Filtered List:/, '### Filtered List');

// Clean multiple consecutive blank lines again at EOF
content = content.replace(/\n{3,}/g, '\n\n');

fs.writeFileSync('aaai_2027_sign_language_proposal.md', content);
