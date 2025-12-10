import { Order, ShippingAddress } from "@/types";
import { mockOrders } from "@/lib/mock-data";

// TODO: Replace with actual Spring Boot API calls
// Endpoint examples:
// - GET /api/v1/users/me/orders - Get user's orders
// - GET /api/v1/orders/:id - Get single order
// - POST /api/v1/orders - Create new order
// - PUT /api/v1/orders/:id/status - Update order status (admin)

/**
 * Fetches orders for the current user
 * TODO: Connect to Spring Boot endpoint GET /api/v1/users/me/orders
 */
export async function getUserOrders(): Promise<Order[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockOrders;
}

/**
 * Fetches a single order by ID
 * TODO: Connect to Spring Boot endpoint GET /api/v1/orders/:id
 */
export async function getOrder(id: string): Promise<Order | null> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockOrders.find((o) => o.id === id) || null;
}

/**
 * Creates a new order
 * TODO: Connect to Spring Boot endpoint POST /api/v1/orders
 */
export async function createOrder(
  items: { productId: string; quantity: number }[],
  shippingAddress: ShippingAddress
): Promise<Order> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 800));
  
  // Mock order creation
  const newOrder: Order = {
    id: `ORD-${Date.now()}`,
    userId: "user-1",
    items: items.map((item) => ({
      productId: item.productId,
      name: "Product Name", // Would be resolved from backend
      price: 0, // Would be set by backend
      quantity: item.quantity,
      imageUrl: "", // Would be resolved from backend
    })),
    subtotal: 0,
    tax: 0,
    total: 0,
    status: "pending",
    shippingAddress,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  return newOrder;
}

// ============================================
// Admin API functions
// ============================================

/**
 * Fetches all orders (admin only)
 * TODO: Connect to Spring Boot endpoint GET /api/v1/admin/orders
 */
export async function getAllOrders(): Promise<Order[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockOrders;
}

/**
 * Updates order status (admin only)
 * TODO: Connect to Spring Boot endpoint PUT /api/v1/orders/:id/status
 */
export async function updateOrderStatus(
  orderId: string,
  status: Order["status"]
): Promise<Order | null> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 400));
  
  const order = mockOrders.find((o) => o.id === orderId);
  if (!order) return null;
  
  // In real implementation, this would update the backend
  return { ...order, status, updatedAt: new Date().toISOString() };
}

/**
 * Get order statistics (admin only)
 * TODO: Connect to Spring Boot endpoint GET /api/v1/admin/stats
 */
export async function getOrderStats(): Promise<{
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  completedOrders: number;
}> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  
  return {
    totalOrders: mockOrders.length,
    totalRevenue: mockOrders.reduce((sum, o) => sum + o.total, 0),
    pendingOrders: mockOrders.filter((o) => o.status === "pending").length,
    completedOrders: mockOrders.filter((o) => o.status === "delivered").length,
  };
}
