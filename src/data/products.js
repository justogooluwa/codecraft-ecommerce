const products = [
  {
    id: 1,
    name: "Apple MacBook Pro 14-inch",
    brand: "Apple",
    category: "Laptops",
    price: 2850000,
    oldPrice: 3100000,
    rating: 4.9,
    reviews: 124,
    stock: 12,
    isAvailable: true,
    isFeatured: true,
    createdAt: "2026-12-10",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700",
    description: "Powerful laptop for professionals and creators.",


images: [
  "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900",
  "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900"
],

specifications: {
  Processor: "Apple M4",
  Memory: "16GB RAM",
  Storage: "512GB SSD",
  Display: "14-inch Retina Display",
  Warranty: "12 Months"
},

installmentOptions: [
  { months: 3, interestRate: 0 },
  { months: 6, interestRate: 5 },
  { months: 12, interestRate: 10 }
],

minimumDepositPercentage: 30

  },
  {
    id: 2,
    name: "Samsung Galaxy S25 Ultra",
    brand: "Samsung",
    category: "Smartphones",
    price: 1850000,
    oldPrice: 1950000,
    rating: 4.8,
    reviews: 98,
    stock: 8,
    isAvailable: true,
    isFeatured: true,
    createdAt: "2026-12-12",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",
    description: "Premium smartphone with advanced camera technology."
  },
  {
    id: 3,
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Accessories",
    price: 450000,
    oldPrice: 500000,
    rating: 4.7,
    reviews: 76,
    stock: 15,
    isAvailable: true,
    isFeatured: false,
    createdAt: "2026-11-20",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    description: "Premium wireless noise-cancelling headphones."
  },
  {
    id: 4,
    name: "Apple iPad Pro",
    brand: "Apple",
    category: "Tablets",
    price: 1650000,
    oldPrice: 1750000,
    rating: 4.9,
    reviews: 85,
    stock: 6,
    isAvailable: true,
    isFeatured: true,
    createdAt: "2026-12-01",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=700",
    description: "High-performance tablet for work and entertainment."
  },
  {
    id: 5,
    name: "Apple Watch Series 10",
    brand: "Apple",
    category: "Smart Watches",
    price: 620000,
    oldPrice: 680000,
    rating: 4.6,
    reviews: 64,
    stock: 0,
    isAvailable: false,
    isFeatured: false,
    createdAt: "2026-10-15",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    description: "Smart watch with health and fitness features."
  },
  {
    id: 6,
    name: "Dell XPS 15",
    brand: "Dell",
    category: "Laptops",
    price: 2200000,
    oldPrice: 2350000,
    rating: 4.8,
    reviews: 91,
    stock: 5,
    isAvailable: true,
    isFeatured: false,
    createdAt: "2026-12-08",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700",
    description: "Premium laptop with excellent performance."
  },
  {
    id: 7,
    name: "PlayStation 5",
    brand: "Sony",
    category: "Gaming",
    price: 1100000,
    oldPrice: 1200000,
    rating: 4.9,
    reviews: 150,
    stock: 9,
    isAvailable: true,
    isFeatured: true,
    createdAt: "2026-12-05",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=700",
    description: "Next-generation gaming console."
  },
  {
    id: 8,
    name: "Samsung Galaxy Tab",
    brand: "Samsung",
    category: "Tablets",
    price: 750000,
    oldPrice: 800000,
    rating: 4.5,
    reviews: 42,
    stock: 0,
    isAvailable: false,
    isFeatured: false,
    createdAt: "2026-09-18",
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=700",
    description: "Versatile tablet for entertainment and productivity."
  }

  
];

export default products;
