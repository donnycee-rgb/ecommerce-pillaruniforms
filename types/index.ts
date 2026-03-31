export type SchoolLevel = "Primary" | "Secondary";
export type Gender = "Boys" | "Girls" | "Unisex";

export interface School {
  id: string;
  name: string;
  slug: string;
  level: SchoolLevel;
  location: string;
  itemCount: number;
  image: string;
  description: string;
  established: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  itemCount: number;
  image: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  schoolId: string;
  schoolName: string;
  schoolSlug: string;
  categoryId: string;
  category: string;
  price: number;
  originalPrice: number;
  isOnSale: boolean;
  salePercent: number;
  sizes: string[];
  gender: Gender;
  level: SchoolLevel;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  inStock: boolean;
  images: string[];
}

export interface Shop {
  id: string;
  name: string;
  location: string;
  address: string;
  phone: string;
  lat: number;
  lng: number;
  openingHours: string;
  schoolsStocked: string[];
}

export type OrderStatus = "Received" | "Processing" | "Ready" | "Dispatched" | "Collected";

export interface OrderItem {
  productId: string;
  name: string;
  schoolName: string;
  size: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  school: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  fulfilmentType: "Walk-in Pickup" | "Home Delivery" | "School Delivery";
  createdAt: string;
  estimatedDelivery: string;
}

export interface Testimonial {
  id: string;
  name: string;
  school: string;
  rating: number;
  quote: string;
  location: string;
  avatar: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  size: string;
}

export type UserRole = "Parent" | "Shop Owner" | "School Admin" | "Super Admin";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  createdAt: string;
  status: "Active" | "Suspended";
}

export interface ShopOwnerDashboardStats {
  totalOrders: number;
  revenue: number;
  pendingOrders: number;
  lowStockItems: number;
}

export interface SchoolAdminDashboardStats {
  totalOrders: number;
  itemsInCatalogue: number;
  pendingApprovals: number;
  activeTerm: string;
}

export interface SuperAdminDashboardStats {
  totalShops: number;
  totalSchools: number;
  totalOrders: number;
  totalRevenue: number;
  totalUsers: number;
  ordersToday: number;
}

