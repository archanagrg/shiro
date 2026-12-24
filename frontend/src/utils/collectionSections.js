export const COLLECTION_SECTIONS = [
    {
        id: 'jackets',
        title: 'Jackets',
        description: 'Structured outerwear built for layering — sharp, minimal, and made for cold city days.',
        subCategory: 'Outerwear',
        keywords: /\b(jacket|jackets|coat|coats|bomber|puffer|parka|blazer|windbreaker|trench|vest|outerwear)\b/i,
    },
    {
        id: 'sweaters',
        title: 'Sweaters',
        description: 'Designed for everyday wear — calm, minimal, and adaptive. Relaxed knits made to keep.',
        subCategory: null,
        keywords: /\b(sweater|sweaters|sweatshirt|sweatshirts|hoodie|hoodies|knit|knitwear|pullover|fleece|crewneck|jumper|cardigan)\b/i,
    },
    {
        id: 'pants',
        title: 'Pants',
        description: 'Wide silhouettes and everyday cuts — tailored movement with a clean streetwear drape.',
        subCategory: 'Bottomwear',
        keywords: /\b(pant|pants|jean|jeans|trouser|trousers|cargo|cargos|denim|jogger|joggers|slack|slacks|chino|chinos|short|shorts|bottomwear)\b/i,
    },
    {
        id: 'tops',
        title: 'Tops',
        description: 'Essential tees and crisp everyday shirts — understated staples crafted for daily rotation.',
        subCategory: 'Topwear',
        keywords: /\b(top|tops|shirt|shirts|tee|tees|t-shirt|tshirt|polo|tank|blouse|flannel|topwear)\b/i,
    },
];

export const getSectionById = (sectionId) =>
    COLLECTION_SECTIONS.find((section) => section.id === sectionId) || null;

export const productMatchesSection = (product, section) => {
    if (!product || !section) return false;

    const name = product.name || '';
    const matchesSubCategory = Boolean(
        section.subCategory && product.subCategory === section.subCategory
    );
    const matchesKeyword = section.keywords.test(name);

    if (section.id === 'pants') {
        if (product.subCategory === 'Outerwear') return false;
        if (/\b(jacket|jackets|coat|coats|shirt|shirts)\b/i.test(name)) return false;
    }

    if (section.id === 'sweaters') {
        if (product.subCategory === 'Bottomwear') return false;
    }

    if (section.id === 'tops') {
        const sweaterSection = getSectionById('sweaters');
        if (sweaterSection?.keywords.test(name)) return false;
    }

    return matchesSubCategory || matchesKeyword;
};
