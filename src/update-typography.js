import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.join(__dirname, 'components');
const pagesDir = path.join(__dirname, 'pages');

const filesToUpdate = [
    path.join(srcDir, 'Bestsellers.tsx'),
    path.join(srcDir, 'NewArrivals.tsx'),
    path.join(srcDir, 'RelatedProducts.tsx'),
    path.join(srcDir, 'RecentlyViewed.tsx'),
    path.join(srcDir, 'QuickAddPopup.tsx'),
    path.join(pagesDir, 'ShopPage.tsx'),
    path.join(pagesDir, 'SearchPage.tsx'),
    path.join(pagesDir, 'WishlistPage.tsx'),
    path.join(srcDir, 'HeroSection.tsx'),
    path.join(srcDir, 'DenimPromoBanner.tsx')
];

filesToUpdate.forEach(file => {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');

        // Product Titles
        content = content.replace(/text-\[9px\] md:text-\[10px\]/g, 'text-xs md:text-[13px]');
        content = content.replace(/text-\[10px\] uppercase tracking-\[0.2em\] text-\[#0F0F10\]/g, 'text-xs md:text-[13px] uppercase tracking-[0.2em] text-[#0F0F10]');

        // Product Prices
        content = content.replace(/text-\[10px\] md:text-xs text-\[#7A7A7A\]/g, 'text-xs md:text-sm text-[#7A7A7A]');
        content = content.replace(/text-xs text-\[#7A7A7A\] font-light/g, 'text-sm text-[#7A7A7A] font-light');

        // Badges
        content = content.replace(/text-\[9px\] font-bold uppercase tracking-\[0.15em\]/g, 'text-[10px] md:text-xs font-bold uppercase tracking-[0.15em]');

        // Quick Add Buttons
        content = content.replace(/text-\[9px\] font-bold uppercase tracking-\[0.2em\]/g, 'text-[11px] md:text-xs font-bold uppercase tracking-[0.2em]');

        // Headings (Hero, Sections) - ensure they use font-heading
        content = content.replace(/className="text-xl md:text-2xl/g, 'className="font-heading text-xl md:text-2xl');
        content = content.replace(/className="text-2xl md:text-3xl/g, 'className="font-heading text-2xl md:text-3xl');

        fs.writeFileSync(file, content, 'utf8');
        console.log(`Updated typography in ${path.basename(file)}`);
    } else {
        console.log(`File not found: ${file}`);
    }
});

console.log('Typography update complete.');
