const fs = require('fs');

let content = fs.readFileSync('aaai_2027_sign_language_proposal.md', 'utf8');

// Fix the title for Direction 3 since I replaced SSM with RNN
content = content.replace(/TITLE: Kinematically Constrained Recurrent Neural Networks for HMC-Decomposed Sign Language Recognition/, 'TITLE: Kinematically Constrained Recurrent Neural Networks for HMC-Decomposed Sign Language Recognition');
content = content.replace(/TITLE: Kinematically Constrained State-Space Models for HMC-Decomposed Sign Language Recognition/, 'TITLE: Kinematically Constrained Recurrent Neural Networks for HMC-Decomposed Sign Language Recognition');

fs.writeFileSync('aaai_2027_sign_language_proposal.md', content);
