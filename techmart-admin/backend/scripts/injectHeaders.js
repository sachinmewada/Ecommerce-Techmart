const fs = require('fs');
const path = require('path');

const frontendDir = path.join(__dirname, '../../frontend');

function updateHtmlFiles(dir) {
    const files = fs.readdirSync(dir);

    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);

        if (stat.isDirectory()) {
            updateHtmlFiles(filePath);
        } else if (file.endsWith('.html')) {
            let content = fs.readFileSync(filePath, 'utf8');
            
            // Check if already injected
            if (content.includes('image-fix.js')) return;

            const injection = `    <link rel="stylesheet" href="/css/flipkart-theme.css">\n    <script src="/js/image-fix.js" defer></script>\n`;
            
            if (content.includes('</head>')) {
                content = content.replace('</head>', injection + '</head>');
                fs.writeFileSync(filePath, content);
                console.log(`Updated: ${file}`);
            }
        }
    });
}

updateHtmlFiles(frontendDir);
console.log('All HTML files updated successfully.');
