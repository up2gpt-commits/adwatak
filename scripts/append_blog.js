const fs = require('fs');

// Parse generated JSON, append to blog-en.ts
const filePath = process.argv[2]; // e.g., /tmp/en_currency.txt
if (!filePath) { console.error('Usage: node append_blog.js <json_file>'); process.exit(1); }

const raw = fs.readFileSync(filePath, 'utf-8').trim();
let enContent;
try {
  enContent = JSON.parse(raw);
} catch(e) {
  // Try to extract JSON from markdown fences
  const match = raw.match(/\{[\s\S]*\}/);
  if (match) enContent = JSON.parse(match[0]);
  else { console.error('Invalid JSON:', raw.slice(0, 200)); process.exit(1); }
}

// Fix keywords if string or null
if (typeof enContent.keywords === 'string') {
  enContent.keywords = enContent.keywords.split(',').map(k => k.trim()).filter(Boolean);
}
if (!Array.isArray(enContent.keywords) || enContent.keywords.length === 0) {
  enContent.keywords = [enContent.slug, enContent.category.toLowerCase()];
}

// Escape backticks and $ in content
let content = enContent.content.replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

const entry = `  {
    slug: "${enContent.slug}",
    title: "${enContent.title.replace(/"/g, '\\"')}",
    excerpt: "${(enContent.excerpt || '').replace(/"/g, '\\"')}",
    date: "${enContent.date}",
    category: "${enContent.category}",
    readTime: "${enContent.readTime}",
    keywords: ${JSON.stringify(enContent.keywords)},
    content: \`${content}\`,
  },
];`;

let blogContent = fs.readFileSync('/home/ops123/adwatak/src/lib/blog-en.ts', 'utf-8');
const lastIdx = blogContent.lastIndexOf('];');
if (lastIdx === -1) { console.error('Cannot find ];'); process.exit(1); }
blogContent = blogContent.slice(0, lastIdx) + entry;
fs.writeFileSync('/home/ops123/adwatak/src/lib/blog-en.ts', blogContent);
console.log(`✅ Appended ${enContent.slug}`);
