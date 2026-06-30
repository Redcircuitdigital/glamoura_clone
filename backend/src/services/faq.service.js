const fs = require('fs');
const path = require('path');
const contentData = require('../data/content');
const FAQModel = require('../models/FAQ');

function loadRawText() {
  const candidates = [
    path.join(__dirname, '../rawfiles/rawText.app.txt'),
    path.join(__dirname, '../rawfiles/rawText.root.txt'),
  ];

  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        return fs.readFileSync(filePath, 'utf8');
      }
    } catch {
      // ignore read failures and continue fallback chain
    }
  }

  return '';
}

function extractSnippet(text, marker, fallback) {
  if (!text) return fallback;
  const index = text.toLowerCase().indexOf(marker.toLowerCase());
  if (index < 0) return fallback;

  const snippet = text.slice(index, index + 360).replace(/\s+/g, ' ').trim();
  return snippet.length > 0 ? snippet : fallback;
}

function getFaqs() {
  const raw = loadRawText();
  if (!raw) return contentData.faqs.map((item) => FAQModel.from(item));

  return [
    {
      id: 1,
      question: 'What is NEXTEL?',
      answer: extractSnippet(raw, 'NEXTEL represents the next evolution of telecom', contentData.faqs[0]?.answer),
    },
    {
      id: 2,
      question: 'How does the revenue sharing model work?',
      answer: extractSnippet(raw, 'Instead of 100% of the ARPU', contentData.faqs[1]?.answer),
    },
    {
      id: 3,
      question: 'How much can I earn?',
      answer: extractSnippet(raw, 'exceeding ₦2,550,000 monthly', contentData.faqs[2]?.answer),
    },
    {
      id: 4,
      question: 'What is the NTU voucher?',
      answer: extractSnippet(raw, 'digital asset called the NTU VOUCHER', contentData.faqs[3]?.answer),
    },
    {
      id: 5,
      question: 'Is the model licensed and compliant?',
      answer: extractSnippet(raw, 'NCC-licensed MVNO framework', contentData.faqs[4]?.answer),
    },
  ].map((item) => FAQModel.from(item));
}

function getFaqById(id) {
  const faqs = getFaqs();
  return faqs.find((item) => item.id === Number(id)) || null;
}

module.exports = { getFaqs, getFaqById };
