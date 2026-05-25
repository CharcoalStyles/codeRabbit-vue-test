export interface Product {
  id: number
  title: string
  description: string
  price: number
  category: string
  image: string
}

export const products: Product[] = [
  { id: 1, title: 'Wireless Headphones', description: 'Premium noise-cancelling wireless headphones with 30-hour battery life.', price: 249.99, category: 'Electronics', image: 'https://picsum.photos/seed/headphones/400/300' },
  { id: 2, title: 'Ergonomic Keyboard', description: 'Mechanical keyboard with Cherry MX switches and wrist rest.', price: 149.99, category: 'Electronics', image: 'https://picsum.photos/seed/keyboard/400/300' },
  { id: 3, title: 'Running Shoes', description: 'Lightweight, responsive running shoes with cloud-like cushioning.', price: 129.99, category: 'Sports', image: 'https://picsum.photos/seed/shoes/400/300' },
  { id: 4, title: 'Canvas Backpack', description: 'Vintage-style waxed canvas backpack with leather straps.', price: 89.99, category: 'Accessories', image: 'https://picsum.photos/seed/backpack/400/300' },
  { id: 5, title: 'Smart Water Bottle', description: 'Temperature-displaying insulated bottle with hydration reminders.', price: 39.99, category: 'Accessories', image: 'https://picsum.photos/seed/bottle/400/300' },
  { id: 6, title: 'Portable Speaker', description: 'Waterproof Bluetooth speaker with deep bass and 12-hour playback.', price: 79.99, category: 'Electronics', image: 'https://picsum.photos/seed/speaker/400/300' },
  { id: 7, title: 'Yoga Mat', description: 'Eco-friendly non-slip yoga mat with carrying strap.', price: 34.99, category: 'Sports', image: 'https://picsum.photos/seed/yoga/400/300' },
  { id: 8, title: 'Leather Journal', description: 'Hand-bound leather journal with 200 pages of acid-free paper.', price: 24.99, category: 'Stationery', image: 'https://picsum.photos/seed/journal/400/300' },
]
