const isBestSeller = (item) =>
    item?.bestSeller === true || item?.bestseller === true;

const getPrimaryImage = (item) =>
    Array.isArray(item?.image) ? item.image[0] : item?.image;

/**
 * Splits products into distinct "Featured" and "New Drops" lists so the two
 * home carousels never show the same products (or duplicate primary images
 * when enough unique items exist).
 */
export const getHomeSections = (source, limit = 10) => {
    if (!Array.isArray(source) || source.length === 0) {
        return { featured: [], newDrops: [] };
    }

    const oldestFirst = [...source].sort((a, b) => (a.date || 0) - (b.date || 0));
    const flagged = oldestFirst.filter(isBestSeller);
    const flaggedIds = new Set(flagged.map((item) => item._id));
    const nonFlaggedOldestFirst = oldestFirst.filter((item) => !flaggedIds.has(item._id));

    // Deduplicate by primary image (flagged bestsellers win) so no image repeats
    // within a section or across Featured and New Drops.
    const seenIds = new Set();
    const seenImages = new Set();
    const uniqueItems = [];

    for (const item of [...flagged, ...nonFlaggedOldestFirst]) {
        if (!item || seenIds.has(item._id)) continue;
        const img = getPrimaryImage(item);
        if (img && seenImages.has(img)) continue;
        uniqueItems.push(item);
        seenIds.add(item._id);
        if (img) seenImages.add(img);
    }

    const featuredLimit =
        uniqueItems.length < limit * 2 ? Math.ceil(uniqueItems.length / 2) : limit;
    const featured = uniqueItems.slice(0, featuredLimit);
    const featuredIds = new Set(featured.map((item) => item._id));

    const newDrops = uniqueItems
        .filter((item) => !featuredIds.has(item._id))
        .sort((a, b) => (b.date || 0) - (a.date || 0))
        .slice(0, limit);

    return { featured, newDrops };
};
