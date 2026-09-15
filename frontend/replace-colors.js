const fs = require('fs');
const path = require('path');

const directories = [
  path.join(__dirname, 'src/components'),
  path.join(__dirname, 'src/app/hospital-dashboard/components')
];

const filesToProcess = [
  path.join(__dirname, 'src/components/DashboardLayout.tsx'),
  path.join(__dirname, 'src/app/hospital-dashboard/page.tsx')
];

// Gather all tsx files
directories.forEach(dir => {
  if (fs.existsSync(dir)) {
    fs.readdirSync(dir).forEach(file => {
      if (file.endsWith('.tsx')) {
        const fullPath = path.join(dir, file);
        if (!filesToProcess.includes(fullPath)) {
          filesToProcess.push(fullPath);
        }
      }
    });
  }
});

const replacements = [
  { search: /'#0f172a'/g, replace: "'#fafafa'" },
  { search: /'rgba\(17,24,39,0\.98\)'/g, replace: "'rgba(255,255,255,0.98)'" },
  { search: /'#fafafa'/g, replace: "'#09090b'" },
  { search: /'#e2eaf8'/g, replace: "'#18181b'" },
  { search: /'#a1a1aa'/g, replace: "'#71717a'" },
  { search: /'rgba\(107,138,173,0\.7\)'/g, replace: "'#71717a'" },
  { search: /'rgba\(107,138,173,0\.5\)'/g, replace: "'#a1a1aa'" },
  { search: /'rgba\(161,161,170,0\.6\)'/g, replace: "'#71717a'" },
  { search: /'rgba\(161,161,170,0\.5\)'/g, replace: "'#a1a1aa'" },
  { search: /'rgba\(0,0,0,0\.2\)'/g, replace: "'rgba(0,0,0,0.02)'" },
  { search: /'rgba\(255,255,255,0\.02\)'/g, replace: "'rgba(0,0,0,0.02)'" },
  { search: /'rgba\(255,255,255,0\.03\)'/g, replace: "'rgba(0,0,0,0.03)'" },
  { search: /'rgba\(255,255,255,0\.05\)'/g, replace: "'rgba(0,0,0,0.05)'" },
  { search: /'rgba\(255,255,255,0\.06\)'/g, replace: "'rgba(0,0,0,0.06)'" },
  { search: /'rgba\(255,255,255,0\.1\)'/g, replace: "'rgba(0,0,0,0.1)'" },
  { search: /'rgba\(255,255,255,0\.15\)'/g, replace: "'rgba(0,0,0,0.15)'" },
  { search: /'rgba\(255,255,255,0\.2\)'/g, replace: "'rgba(0,0,0,0.2)'" },
  { search: /'#0a1628'/g, replace: "'#ffffff'" },
  { search: /'rgba\(10,18,38,0\.8\)'/g, replace: "'#ffffff'" },
  { search: /'rgba\(99,102,241,0\.15\)'/g, replace: "'rgba(0,0,0,0.08)'" },
  { search: /'#060b18'/g, replace: "'#ffffff'" },
  { search: /hover:bg-white\/5/g, replace: "hover:bg-black/5" },
  { search: /hover:bg-white\/10/g, replace: "hover:bg-black/10" },
  { search: /grid-dark/g, replace: "dot-pattern" }, // Switch background pattern
  { search: /'#22d3ee'/g, replace: "'#0ea5e9'" }, // Cyan
  { search: /'#a78bfa'/g, replace: "'#8b5cf6'" }, // Violet
  { search: /'rgba\(34,211,238/g, replace: "'rgba(14,165,233" }, // Cyan rgba
  { search: /'rgba\(167,139,250/g, replace: "'rgba(139,92,246" }, // Violet rgba
];

filesToProcess.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;
    replacements.forEach(({ search, replace }) => {
      content = content.replace(search, replace);
    });
    if (content !== original) {
      fs.writeFileSync(file, content, 'utf8');
      console.log(`Updated ${file}`);
    }
  }
});
