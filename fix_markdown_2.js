const fs = require('fs');

let content = fs.readFileSync('aaai_2027_sign_language_proposal.md', 'utf8');

// Fix MD022: Headings should be surrounded by blank lines (run again for missed h3s)
content = content.replace(/([^\n])\n(### .*?)\n([^\n])/g, '$1\n\n$2\n\n$3');

// Fix MD012: Multiple consecutive blank lines
content = content.replace(/\n{3,}/g, '\n\n');

// We are going to ignore MD013 (line length) because breaking up lines in markdown manually can mess up formatting and the prompt doesn't mandate 80-char limits. We will create a markdownlint config to ignore MD013.

fs.writeFileSync('aaai_2027_sign_language_proposal.md', content);
