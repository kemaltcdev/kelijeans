const fs = require('fs');
const path = require('path');

const dir = 'c:\\xampp\\htdocs\\keli-jeans\\src';
const components = [
    'components/Bestsellers.tsx',
    'components/NewArrivals.tsx',
    'components/RelatedProducts.tsx',
    'components/RecentlyViewed.tsx',
    'pages/ShopPage.tsx',
    'pages/SearchPage.tsx'
];

components.forEach(relPath => {
    const file = path.join(dir, relPath);
    let content = fs.readFileSync(file, 'utf8');

    // Pattern for the old Quick Add button at the end
    // Includes standard and specific class attributes found
    const oldQuickAddRegex = /\{\/\* Quick Add Button[\s\S]*?className="[\s\S]*?Brzi Dodaj\s*<\/button>/g;

    // Replace old button with the specific Mobile-only version
    if (oldQuickAddRegex.test(content)) {
        content = content.replace(oldQuickAddRegex, `
                            {/* Quick Add Button Mobile */}
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setQuickAddProduct(product);
                                }}
                                className="block md:hidden mt-4 bg-[#0F0F10] text-white text-[9px] font-bold uppercase tracking-[0.2em] py-3 px-4 w-full text-center hover:bg-[#D90429] transition-colors duration-300"
                            >
                                DODAJ U KORPU
                            </button>`);
    }

    // Now, we inject the Desktop version right after the Wishlist button inside the image relative container
    const wishlistRegex = /(<HeartIcon\s+className="h-4 w-4"\s+strokeWidth=\{1\.5\}\s*\/>\s*<\/button>\s*)(<\/div>\s*<div\s+className="flex flex-col)/g;

    if (wishlistRegex.test(content)) {
        content = content.replace(wishlistRegex, `$1

                                {/* Quick Add Button Desktop */}
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setQuickAddProduct(product);
                                    }}
                                    className="hidden md:block absolute bottom-4 left-4 right-[3.5rem] opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 bg-[#0F0F10] text-white text-[9px] font-bold uppercase tracking-[0.2em] py-3 px-4 transition-all duration-500 z-20 text-center"
                                >
                                    DODAJ U KORPU
                                </button>
                            $2`);
    }

    fs.writeFileSync(file, content);
    console.log(`Updated ${file}`);
});
