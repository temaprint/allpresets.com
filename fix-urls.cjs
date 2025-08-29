// fix-urls.cjs
const fs = require('fs');
const path = require('path');
const glob = require('glob'); // пакет glob должен быть установлен

const PRESETS_DIR = path.join(__dirname, 'src/content/presets');

function formatUrl(originalUrl) {
    let url = originalUrl.trim();

    // Убираем начальный и конечный слэш для обработки
    url = url.replace(/^\/|\/$/g, '');

    // Заменяем все недопустимые символы на дефис
    url = url
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, '-')   // оставляем только a-z, 0-9, -
        .replace(/-+/g, '-')           // несколько дефисов в один
        .replace(/^-|-$/g, '');        // удаляем дефисы в начале/конце

    // Если начинается с цифры, добавляем префикс
    if (/^\d/.test(url)) {
        url = 'preset-' + url;
    }

    return '/' + url;
}

// Используем glob.sync для совместимости с CJS
const files = glob.sync(`${PRESETS_DIR}/**/*.md`);

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf-8');

    // Ищем url: в начале YAML
    const urlMatch = content.match(/^url:\s*(.+)$/m);
    if (urlMatch) {
        const originalUrl = urlMatch[1].trim();
        const newUrl = formatUrl(originalUrl);

        content = content.replace(/^url:\s*.+$/m, `url: ${newUrl}`);
        fs.writeFileSync(file, content, 'utf-8');
        console.log(`Fixed URL in ${file}: ${originalUrl} → ${newUrl}`);
    }
});
