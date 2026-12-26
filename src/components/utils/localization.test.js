import { formatCurrency } from './cartUtils';
import { getProductName, getCategoryName, getProductDescription } from './productUtils';
import offlineStore from '../../services/resilience/offlineStore';

describe('English Formatting & Catalog Normalization Tests', () => {
    describe('formatCurrency', () => {
        test('formats USD currency with dollar sign and two decimal places', () => {
            expect(formatCurrency(5.2)).toBe('$5.20');
            expect(formatCurrency(18)).toBe('$18.00');
            expect(formatCurrency(1250.5)).toBe('$1,250.50');
        });

        test('handles 0 and invalid numbers gracefully', () => {
            expect(formatCurrency(0)).toBe('$0.00');
            expect(formatCurrency(null)).toBe('$0.00');
            expect(formatCurrency(undefined)).toBe('$0.00');
            expect(formatCurrency(-10)).toBe('$0.00');
        });
    });

    describe('getProductName', () => {
        test('returns trimmed English product names', () => {
            expect(getProductName({ name: 'Organic Vine Tomatoes' }))
                .toBe('Organic Vine Tomatoes');
            expect(getProductName({ name: '  Sunstar 100% Fresh Orange Juice  ' }))
                .toBe('Sunstar 100% Fresh Orange Juice');
        });

        test('falls back gracefully on empty or missing name', () => {
            expect(getProductName(null)).toBe('Fresh Organic Product');
            expect(getProductName({})).toBe('Fresh Organic Product');
            expect(getProductName({ name: '   ' })).toBe('Fresh Organic Product');
        });
    });

    describe('getCategoryName', () => {
        test('normalizes legacy category names to standard English labels', () => {
            expect(getCategoryName('Vegetable')).toBe('Organic Vegetables');
            expect(getCategoryName('Breads')).toBe('Fresh Bakery');
            expect(getCategoryName('Beverages')).toBe('Beverages & Dairy');
            expect(getCategoryName('Meet Products')).toBe('Meat & Seafood');
            expect(getCategoryName('Sweets')).toBe('Sweets & Honey');
            expect(getCategoryName('Fruits')).toBe('Fresh Fruits');
        });

        test('accepts category objects and preserves standard labels', () => {
            expect(getCategoryName({ category: 'Organic Vegetables' })).toBe('Organic Vegetables');
            expect(getCategoryName({ category: 'Fruit Juices' })).toBe('Fruit Juices');
        });

        test('falls back gracefully on empty category', () => {
            expect(getCategoryName('')).toBe('Organic Vegetables');
            expect(getCategoryName(null)).toBe('Organic Vegetables');
        });
    });

    describe('getProductDescription', () => {
        test('returns English default description when missing', () => {
            expect(getProductDescription({})).toContain('organic groceries');
        });
    });

    describe('OfflineStore English schema initialization and versioning', () => {
        beforeEach(() => {
            localStorage.clear();
            offlineStore.initialize();
        });

        test('initializes and returns products with English names and details', () => {
            const products = offlineStore.getProducts();
            expect(products.length).toBeGreaterThan(0);
            products.forEach(p => {
                expect(p.name).not.toMatch(/[\u00C0-\u024F\u1E00-\u1EFF]/);
                expect(p.detail).not.toMatch(/[\u00C0-\u024F\u1E00-\u1EFF]/);
            });
        });

        test('initializes and returns categories with English names', () => {
            const categories = offlineStore.getCategories();
            expect(categories.length).toBeGreaterThan(0);
            categories.forEach(c => {
                expect(c.category).not.toMatch(/[\u00C0-\u024F\u1E00-\u1EFF]/);
            });
        });

        test('resets outdated localStorage schema to clean English seed data', () => {
            localStorage.removeItem('foodmart_offline_version');
            localStorage.setItem('foodmart_offline_products', JSON.stringify([
                { id: 1, name: 'Outdated Legacy Item', price: 99 }
            ]));

            offlineStore.initialize();

            expect(offlineStore.getProducts()[0].name).toBe('Organic Vine Tomatoes');
            expect(localStorage.getItem('foodmart_offline_version')).toBe('2.0-en');
        });
    });
});
