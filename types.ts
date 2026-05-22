export interface Product {
  id: string;
  name: string;
  price: number;
  discountPrice?: number;
  category: string;
  image: string;
  description: string;
  rating: number;
  salesCount: number;
  stock: number;
  isFlashSale: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: 'bKash' | 'Nagad' | 'Rocket';
  senderNumber: string;
  transactionId: string;
  items: {
    productId: string;
    productName: string;
    productImage: string;
    price: number;
    quantity: number;
  }[];
  totalAmount: number;
  status: 'Pending' | 'Approved' | 'Rejected';
  orderDate: string;
}

export type Category = 'All' | 'Electronics' | 'Men\'s Fashion' | 'Women\'s Fashion' | 'Home & Living' | 'Groceries' | 'Beauty & Health';
