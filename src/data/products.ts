export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    originalPrice?: number;
    image: string;
    images?: string[];
    category: 'tops' | 'bottoms' | 'dresses' | 'outerwear' | 'accessories';
    sizes: string[];
    colors: { name: string; hex: string }[];
    isNew?: boolean;
    isSale?: boolean;
    isTrending?: boolean;
}

export const products: Product[] = [
    {
        id: '1',
        name: 'Neon Dreams Hoodie',
        description: 'Oversized hoodie with gradient neon print. Perfect for late-night vibes and making a statement. Features a kangaroo pocket and ribbed cuffs.',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop',
        category: 'tops',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: [
            { name: 'Purple Haze', hex: '#8b5cf6' },
            { name: 'Cyber Pink', hex: '#ff2d92' },
        ],
        isNew: true,
        isTrending: true,
    },
    {
        id: '2',
        name: 'Cyber Cargo Pants',
        description: 'Techwear-inspired cargo pants with multiple pockets and reflective details. Adjustable waist and ankle cuffs for the perfect fit.',
        price: 129.99,
        originalPrice: 159.99,
        image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop',
        category: 'bottoms',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: [
            { name: 'Stealth Black', hex: '#1a1a24' },
            { name: 'Military Green', hex: '#84cc16' },
        ],
        isSale: true,
    },
    {
        id: '3',
        name: 'Holographic Crop Top',
        description: 'Shimmering holographic fabric that catches light from every angle. A festival essential that screams main character energy.',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop',
        category: 'tops',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: [
            { name: 'Silver Holo', hex: '#c0c0c0' },
            { name: 'Pink Holo', hex: '#ff69b4' },
        ],
        isTrending: true,
    },
    {
        id: '4',
        name: 'Y2K Mini Dress',
        description: 'Throwback Y2K aesthetic with a modern twist. Butterfly details and iridescent fabric make this dress unforgettable.',
        price: 99.99,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop',
        category: 'dresses',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: [
            { name: 'Baby Blue', hex: '#06b6d4' },
            { name: 'Lavender', hex: '#c4b5fd' },
        ],
        isNew: true,
    },
    {
        id: '5',
        name: 'Puffer Cloud Jacket',
        description: 'Ultra-cozy oversized puffer with cloud-like comfort. Water-resistant and perfect for cold weather flexing.',
        price: 189.99,
        originalPrice: 249.99,
        image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&h=800&fit=crop',
        category: 'outerwear',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
            { name: 'Arctic White', hex: '#f4f4f5' },
            { name: 'Sunset Orange', hex: '#f97316' },
        ],
        isSale: true,
        isTrending: true,
    },
    {
        id: '6',
        name: 'Mesh Layer Top',
        description: 'Sheer mesh top with subtle sparkle details. Layer over anything for that extra dimension to your fit.',
        price: 39.99,
        image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&h=800&fit=crop',
        category: 'tops',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: [
            { name: 'Noir', hex: '#0a0a0f' },
            { name: 'Blush', hex: '#fda4af' },
        ],
    },
    {
        id: '7',
        name: 'Gradient Wide Legs',
        description: 'Flowy wide-leg pants with a stunning gradient dye effect. High-waisted for that perfect silhouette.',
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop',
        category: 'bottoms',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: [
            { name: 'Sunset Fade', hex: '#ff2d92' },
            { name: 'Ocean Fade', hex: '#06b6d4' },
        ],
        isNew: true,
    },
    {
        id: '8',
        name: 'Chain Link Belt',
        description: 'Chunky chain belt that adds instant edge to any outfit. Adjustable length with a statement clasp.',
        price: 34.99,
        image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&h=800&fit=crop',
        category: 'accessories',
        sizes: ['ONE SIZE'],
        colors: [
            { name: 'Silver', hex: '#c0c0c0' },
            { name: 'Gold', hex: '#fbbf24' },
        ],
        isTrending: true,
    },
    {
        id: '9',
        name: 'Oversized Blazer',
        description: 'Boss energy in blazer form. Relaxed fit with padded shoulders for that power silhouette.',
        price: 149.99,
        image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop',
        category: 'outerwear',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [
            { name: 'Charcoal', hex: '#374151' },
            { name: 'Cream', hex: '#fef3c7' },
        ],
    },
    {
        id: '10',
        name: 'Velvet Slip Dress',
        description: 'Luxe velvet slip dress that drapes beautifully. Cowl neckline and adjustable straps for the perfect evening look.',
        price: 119.99,
        originalPrice: 149.99,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&h=800&fit=crop',
        category: 'dresses',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: [
            { name: 'Emerald', hex: '#10b981' },
            { name: 'Wine', hex: '#881337' },
        ],
        isSale: true,
    },
    {
        id: '11',
        name: 'Platform Sneakers',
        description: 'Chunky platform sneakers that add height and attitude. Memory foam insole for all-day comfort.',
        price: 159.99,
        image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=800&fit=crop',
        category: 'accessories',
        sizes: ['36', '37', '38', '39', '40', '41', '42'],
        colors: [
            { name: 'Cloud White', hex: '#ffffff' },
            { name: 'Triple Black', hex: '#000000' },
        ],
        isNew: true,
        isTrending: true,
    },
    {
        id: '12',
        name: 'Graphic Tee - "No Signal"',
        description: 'Oversized tee with retro tech-inspired graphics. Made from 100% organic cotton for that soft, lived-in feel.',
        price: 44.99,
        image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop',
        category: 'tops',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: [
            { name: 'Washed Black', hex: '#27272a' },
            { name: 'Vintage White', hex: '#f5f5f4' },
        ],
    },
];

export const categories = [
    { id: 'all', name: 'All', icon: '✨' },
    { id: 'tops', name: 'Tops', icon: '👕' },
    { id: 'bottoms', name: 'Bottoms', icon: '👖' },
    { id: 'dresses', name: 'Dresses', icon: '👗' },
    { id: 'outerwear', name: 'Outerwear', icon: '🧥' },
    { id: 'accessories', name: 'Accessories', icon: '💎' },
];

export function getProductById(id: string): Product | undefined {
    return products.find(p => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
    if (category === 'all') return products;
    return products.filter(p => p.category === category);
}

export function getTrendingProducts(): Product[] {
    return products.filter(p => p.isTrending);
}

export function getNewArrivals(): Product[] {
    return products.filter(p => p.isNew);
}

export function getSaleProducts(): Product[] {
    return products.filter(p => p.isSale);
}
