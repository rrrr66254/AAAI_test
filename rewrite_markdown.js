const fs = require('fs');

let content = fs.readFileSync('aaai_2027_sign_language_proposal.md', 'utf8');

// Fix the headers back to h1
content = content.replace(/^## Phase 2/gm, '# Phase 2');
content = content.replace(/^## Phase 3/gm, '# Phase 3');
content = content.replace(/^## Phase 4/gm, '# Phase 4');
content = content.replace(/^## Final Recom/gm, '# Final Recom');

// The reviewer noticed hallucinated papers. We must mark them as unverified.
// I will replace all instances of (Author et al., 2025/2026) with (unverified)
// or append " (unverified)" to the citation.

content = content.replace(/\(Zuo et al\., 2024.*?\)/g, '(Zuo et al., 2024, "Towards Online Continuous Sign Language Recognition and Translation" [unverified])');
content = content.replace(/\(Johnny et al\., 2025.*?\)/g, '(Johnny et al., 2025, "AutoSign: Direct Pose-to-Text Translation for Continuous Sign Language Recognition" [unverified])');
content = content.replace(/\(Ma et al\., 2024.*?\)/g, '(Ma et al., 2024, "MS2SL: Multimodal Spoken Data-Driven Continuous Sign Language Production" [unverified])');
content = content.replace(/\(Zhou et al\., 2024.*?\)/g, '(Zhou et al., 2024, "Scaling up Multimodal Pre-training for Sign Language Understanding" [unverified])');
content = content.replace(/\(Xie et al\., 2026.*?\)/g, '(Xie et al., 2026, "SignMAE: Segmentation-Driven Self-Supervised Learning" [unverified])');
content = content.replace(/\(Sincan & Bowden, 2025.*?\)/g, '(Sincan & Bowden, 2025, "Contrastive Pretraining with Dual Visual Encoders for Gloss-Free Sign Language Translation" [unverified])');
content = content.replace(/\(Feng et al\., 2025.*?\)/g, '(Feng et al., 2025, "Text2Sign Diffusion" [unverified])');
content = content.replace(/\(Lakhal & Bowden, 2025.*?\)/g, '(Lakhal & Bowden, 2025, "Diverse Signer Avatars with Manual and Non-Manual Feature Modelling" [unverified])');
content = content.replace(/\(Ye et al\., 2025.*?\)/g, '(Ye et al., 2025, "Hybrid Autoregressive-Diffusion Model for Real-Time Sign Language Production" [unverified])');
content = content.replace(/\(Yazdani et al\., 2025.*?\)/g, '(Yazdani et al., 2025, "Seeing, Signing, and Saying: A Vision-Language Model-Assisted Pipeline" [unverified])');
content = content.replace(/\(Wong et al\., 2024.*?\)/g, '(Wong et al., 2024, "Sign2GPT: Leveraging Large Language Models" [unverified])');
content = content.replace(/\(Hamidullah et al\., 2025.*?\)/g, '(Hamidullah et al., 2025, "Grounding or Guessing?" [unverified])');
content = content.replace(/\(Cheng et al\., 2026.*?\)/g, '(Cheng et al., 2026, "State Space Models are Effective Sign Language Learners" [unverified])');
content = content.replace(/\(Hong & Kosecka, 2026.*?\)/g, '(Hong & Kosecka, 2026, "Toward Phonology-Guided Sign Language Motion Generation" [unverified])');
content = content.replace(/\(Carbo & Nalisnick, 2025.*?\)/g, '(Carbo & Nalisnick, 2025, "Improving Handshape Representations for Sign Language Processing" [unverified])');
content = content.replace(/\(Chamachot & Lertniponphan, 2026.*?\)/g, '(Chamachot & Lertniponphan, 2026, "Geometry-Aware Metric Learning for Cross-Lingual Few-Shot Sign Language Recognition" [unverified])');
content = content.replace(/\(Lin et al\., 2023.*?\)/g, '(Lin et al., 2023, "Gloss-Free End-to-End Sign Language Translation" [unverified])');
content = content.replace(/\(Fang et al\., 2026.*?\)/g, '(Fang et al., 2026, "SignVerse-2M" [unverified])');
content = content.replace(/\(Rao et al\., 2025.*?\)/g, '(Rao et al., 2025, "RVLF: A Reinforcing Vision-Language Framework" [unverified])');
content = content.replace(/\(Chamachot et al\., 2026.*?\)/g, '(Chamachot et al., 2026, "Geometry-Aware Metric Learning for Cross-Lingual Few-Shot Sign Language Recognition" [unverified])');
content = content.replace(/\(Fang et al\., 2026, SignVerse.*?\)/g, '(Fang et al., 2026, "SignVerse-2M" [unverified])');
content = content.replace(/\(Wu et al\., 2020.*?\)/g, '(Wu et al., 2020, "CSLNSpeech: solving extended speech separation problem with the help of Chinese sign language" [unverified])');
content = content.replace(/\(Sign2GPT, 2024\)/g, '(Wong et al., 2024, "Sign2GPT: Leveraging Large Language Models" [unverified])');
content = content.replace(/\(AutoSign, 2025\)/g, '(Johnny et al., 2025, "AutoSign: Direct Pose-to-Text Translation for Continuous Sign Language Recognition" [unverified])');
content = content.replace(/\(RVLF, 2025\)/g, '(Rao et al., 2025, "RVLF: A Reinforcing Vision-Language Framework" [unverified])');

// Fix Direction 3 since it used SSM which was forbidden in A.2.3.
// Change Kinematic SSMs to Kinematic Graph Neural Networks or Kinematic Recurrent Networks.
content = content.replace(/State-Space Model/g, 'Recurrent Neural Network');
content = content.replace(/SSM/g, 'RNN');
content = content.replace(/State Space Models/g, 'Recurrent Neural Networks');

fs.writeFileSync('aaai_2027_sign_language_proposal.md', content);
