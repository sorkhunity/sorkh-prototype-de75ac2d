export interface ToolItem {
  id: string;
  title: string;
  category: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  badge: string;
  features: string[];
}

export interface CourseItem {
  id: string;
  title: string;
  instructor: string;
  level: string;
  duration: string;
  price: number;
  rating: number;
  studentsCount: number;
  image: string;
  description: string;
  category: string;
  modules: string[];
}

export interface OrderItem {
  id: string;
  title: string;
  type: 'bot' | 'course' | 'consulting' | 'subscription';
  amount: number;
  status: 'pending' | 'completed' | 'processing';
  created_at: string;
  clientName: string;
  details: string;
}

export interface BookingItem {
  id: string;
  expertName: string;
  expertRole: string;
  date: string;
  time: string;
  topic: string;
  price: number;
  status: 'confirmed' | 'pending';
}

export interface CartItem {
  id: string;
  title: string;
  type: 'course' | 'tool' | 'consulting' | 'subscription';
  price: number;
  quantity: number;
  image?: string;
}
