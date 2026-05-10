const fs = require('fs');

let content = fs.readFileSync('aaai_2027_sign_language_proposal.md', 'utf8');

// Fix MD025: Multiple top-level headings
// Change top-level headings to h2 unless it's the very first line
content = content.replace(/^# Phase/gm, '## Phase');
content = content.replace(/^# Final/gm, '## Final');
// Revert the very first heading to h1
content = content.replace(/^## Phase 1/, '# Phase 1');

// Fix MD022: Headings should be surrounded by blank lines
content = content.replace(/([^\n])\n(#+ .*?)\n([^\n])/g, '$1\n\n$2\n\n$3');
content = content.replace(/([^\n])\n(#+ .*?)\n([^\n])/g, '$1\n\n$2\n\n$3');

// Fix MD032: Lists should be surrounded by blank lines
content = content.replace(/([^\n])\n(- .*)/g, '$1\n\n$2');
content = content.replace(/([^\n])\n(\d+\. .*)/g, '$1\n\n$2');

// Trailing spaces
content = content.split('\n').map(line => line.trimEnd()).join('\n');

fs.writeFileSync('aaai_2027_sign_language_proposal.md', content);
