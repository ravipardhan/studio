export type Course = {
  id: number;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  price: number;
  instructor: {
    name: string;
    bio: string;
    avatarId: string;
  };
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  imageUrl: string;
  imageHint: string;
  rating: number;
  category: string;
  whatYoullLearn: string[];
};

export type Testimonial = {
  name: string;
  title: string;
  quote: string;
  avatarId: string;
  rating: number;
};

export type CartItem = {
  id: number;
  title: string;
  price: number;
  imageUrl: string;
  quantity: number;
};

export type Order = {
  id: string;
  date: string;
  total: number;
  status: 'Processing' | 'Completed' | 'Refunded';
  items: CartItem[];
};
