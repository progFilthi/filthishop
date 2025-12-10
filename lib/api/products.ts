import { Product } from "@/types";
import { mockProducts } from "@/lib/mock-data";

// TODO: Replace with actual Spring Boot API calls
// Endpoint examples:
// - GET /api/v1/products - List all products
// - GET /api/v1/products/:id - Get single product
// - GET /api/v1/products?category=:category - Filter by category
// - GET /api/v1/products?search=:query - Search products

/**
 * Fetches all products
 * TODO: Connect to Spring Boot endpoint GET /api/v1/products
 */
export async function getProducts(): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockProducts;
}

/**
 * Fetches a single product by ID
 * TODO: Connect to Spring Boot endpoint GET /api/v1/products/:id
 */
export async function getProduct(id: string): Promise<Product | null> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockProducts.find((p) => p.id === id) || null;
}

/**
 * Fetches products by category
 * TODO: Connect to Spring Boot endpoint GET /api/v1/products?category=:category
 */
export async function getProductsByCategory(category: string): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 400));
  
  if (category === "All") {
    return mockProducts;
  }
  
  return mockProducts.filter((p) => p.category === category);
}

/**
 * Search products by name or description
 * TODO: Connect to Spring Boot endpoint GET /api/v1/products/search?q=:query
 */
export async function searchProducts(query: string): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 400));
  
  const lowerQuery = query.toLowerCase();
  return mockProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Get featured products for homepage
 * TODO: Connect to Spring Boot endpoint GET /api/v1/products/featured
 */
export async function getFeaturedProducts(): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 400));
  // Return first 4 products as featured
  return mockProducts.slice(0, 4);
}

/**
 * Get related products (excluding the current one)
 * TODO: Connect to Spring Boot endpoint GET /api/v1/products/:id/related
 */
export async function getRelatedProducts(productId: string): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  
  const currentProduct = mockProducts.find((p) => p.id === productId);
  if (!currentProduct) return [];
  
  // Return products in the same category (excluding current)
  return mockProducts
    .filter((p) => p.id !== productId && p.category === currentProduct.category)
    .slice(0, 4);
}
