const fs = require('fs');
const path = require('path');

const pages = [
    'index.html', 'login.html', 'products.html', 'product.html',
    'cart.html', 'men.html', 'women.html', 'accessories.html'
];

pages.forEach(file => {
    if (!fs.existsSync(file)) return;
    let html = fs.readFileSync(file, 'utf8');

    // ===== 1. FitZone logo (a or div or span) => index.html =====
    // Fix any FitZone logo link with href="#"
    html = html.replace(
        /<a([^>]*?)href="#"([^>]*?)>FitZone<\/a>/g,
        '<a$1href="index.html"$2>FitZone</a>'
    );
    // Replace div logos
    html = html.replace(
        /<div class="text-2xl font-black text-\[#ccff00\] tracking-tighter font-\['Lexend'\]">FitZone<\/div>/g,
        `<a href="index.html" class="text-2xl font-black text-[#ccff00] tracking-tighter font-['Lexend']">FitZone</a>`
    );
    // Replace span logos
    html = html.replace(
        /<span class="text-2xl font-black text-\[#ccff00\] tracking-tighter font-\['Lexend'\]">FitZone<\/span>/g,
        `<a href="index.html" class="text-2xl font-black text-[#ccff00] tracking-tighter font-['Lexend']">FitZone</a>`
    );

    // ===== 2. Fix duplicate href attributes (e.g. href="men.html" href="men.html") =====
    html = html.replace(/href="([^"]+)"\s+href="([^"]+)"/g, 'href="$1"');

    // ===== 3. Nav links =====
    // Fix any remaining unlinked nav anchors
    html = html.replace(/href="#"\s*>Men<\/a>/g, 'href="men.html">Men</a>');
    html = html.replace(/href="#"\s*>Women<\/a>/g, 'href="women.html">Women</a>');
    html = html.replace(/href="#"\s*>Accessories<\/a>/g, 'href="accessories.html">Accessories</a>');

    // ===== 4. Category cards on homepage => correct pages =====
    // Men card
    html = html.replace(
        /<div class="group relative aspect-\[3\/4\] overflow-hidden cursor-pointer">\s*<img[^>]+data-alt="Athletic man[^"]*"[^>]*\/>/g,
        match => `<div class="group relative aspect-[3/4] overflow-hidden cursor-pointer" onclick="window.location.href='men.html'">${match.replace('<div class="group relative aspect-[3/4] overflow-hidden cursor-pointer">', '')}`
    );
    // Women card
    html = html.replace(
        /<div class="group relative aspect-\[3\/4\] overflow-hidden cursor-pointer">\s*<img[^>]+data-alt="Professional female athlete[^"]*"[^>]*\/>/g,
        match => `<div class="group relative aspect-[3/4] overflow-hidden cursor-pointer" onclick="window.location.href='women.html'">${match.replace('<div class="group relative aspect-[3/4] overflow-hidden cursor-pointer">', '')}`
    );
    // Accessories card
    html = html.replace(
        /<div class="group relative aspect-\[3\/4\] overflow-hidden cursor-pointer">\s*<img[^>]+data-alt="Close-up of premium fitness accessories[^"]*"[^>]*\/>/g,
        match => `<div class="group relative aspect-[3/4] overflow-hidden cursor-pointer" onclick="window.location.href='accessories.html'">${match.replace('<div class="group relative aspect-[3/4] overflow-hidden cursor-pointer">', '')}`
    );

    // ===== 5. Shopping cart icon => cart.html =====
    html = html.replace(
        /<button class="([^"]*)">\s*<span class="material-symbols-outlined"[^>]*>shopping_cart<\/span>\s*<\/button>/g,
        `<a href="cart.html" class="$1 cursor-pointer"><span class="material-symbols-outlined">shopping_cart</span></a>`
    );

    // ===== 6. Account icon => login.html =====
    html = html.replace(
        /<button class="([^"]*)">\s*<span class="material-symbols-outlined"[^>]*>account_circle<\/span>\s*<\/button>/g,
        `<a href="login.html" class="$1 cursor-pointer"><span class="material-symbols-outlined">account_circle</span></a>`
    );

    // ===== 7. Product cards => product.html =====
    // Cards with class "group" on homepage 
    html = html.replace(/<div class="group">/g,
        `<div class="group cursor-pointer" onclick="window.location.href='product.html'">`
    );
    // Cards with bg-surface-container in product listing
    html = html.replace(
        /<div class="bg-surface-container border border-outline-variant group overflow-hidden/g,
        `<div onclick="window.location.href='product.html'" class="bg-surface-container border border-outline-variant group cursor-pointer overflow-hidden`
    );

    // ===== 8. Inject main.js before </body> if not already there =====
    if (!html.includes('src="main.js"')) {
        html = html.replace('</body>', '<script src="main.js"></script>\n</body>');
    }

    fs.writeFileSync(file, html);
    console.log(`✓ Fixed: ${file}`);
});

console.log('\n✅ All pages updated successfully!');
