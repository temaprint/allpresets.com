// fix-images.cjs
const fs = require('fs');
const path = require('path');
const glob = require('glob');

const PRESETS_DIR = path.join(__dirname, 'src/content/presets');
const BASE_URL = 'https://allpresets.com';

const files = glob.sync(`${PRESETS_DIR}/**/*.md`);

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf-8');

    // Ищем image: с локальным путем
    const imageMatch = content.match(/^image:\s*(\/.+)$/m);
    if (imageMatch) {
        const localPath = imageMatch[1].trim();
        const newUrl = BASE_URL + localPath;

        content = content.replace(/^image:\s*\/.+$/m, `image: ${newUrl}`);
        fs.writeFileSync(file, content, 'utf-8');
        console.log(`Fixed image in ${file}: ${localPath} → ${newUrl}`);
    }
});
