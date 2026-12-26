import fallbackImage from '../../images/basket.png';
import { extractFilenames, formatCurrency, sanitizePrice } from './cartUtils';

const imageContext = process.env.NODE_ENV === 'test'
    ? null
    : require.context('../../images', false, /\.(png|jpe?g|gif|webp|svg)$/);

const CATEGORY_NORMALIZATION_MAP = {
    'meet products': 'Meat & Seafood',
    'vegetable': 'Organic Vegetables',
    'vegetables': 'Organic Vegetables',
    'breads': 'Fresh Bakery',
    'bakery': 'Fresh Bakery',
    'beverages': 'Beverages & Dairy',
    'sweets': 'Sweets & Honey',
    'fruits': 'Fresh Fruits',
};

export function getProductImageSrc(productOrImage) {
    const imageValue = typeof productOrImage === 'string' ? productOrImage : productOrImage?.image;
    const filenames = extractFilenames(imageValue);

    for (const filename of filenames) {
        try {
            if (imageContext) return imageContext(`./${filename}`);
        } catch {
            // Try the next filename before falling back.
        }
    }

    return fallbackImage;
}

export function getProductImageList(productOrImage) {
    const imageValue = typeof productOrImage === 'string' ? productOrImage : productOrImage?.image;
    const filenames = extractFilenames(imageValue);
    const images = filenames.reduce((list, filename) => {
        try {
            if (imageContext) list.push(imageContext(`./${filename}`));
        } catch {
            // Ignore broken image names from API data.
        }
        return list;
    }, []);

    return images.length > 0 ? images : [fallbackImage];
}

export function getProductName(product) {
    if (!product) return 'Fresh Organic Product';
    const rawName = String(product.name || '').trim();
    return rawName || 'Fresh Organic Product';
}

export function getCategoryName(categoryOrName) {
    if (!categoryOrName) return 'Organic Vegetables';
    const raw = typeof categoryOrName === 'string' ? categoryOrName : categoryOrName?.category || '';
    const trimmed = raw.trim();
    if (!trimmed) return 'Organic Vegetables';

    const lower = trimmed.toLowerCase();
    return CATEGORY_NORMALIZATION_MAP[lower] || trimmed;
}

export function getProductPrice(product) {
    return sanitizePrice(product?.price);
}

export function getProductPriceLabel(product) {
    return formatCurrency(getProductPrice(product));
}

export function getProductDescription(product) {
    return product?.detail || product?.description || 'Fresh, sustainably sourced organic groceries harvested and packed with care to preserve natural flavor and nutrition.';
}

export { fallbackImage };
