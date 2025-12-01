export interface Book {
  uuid: number;
  isbn: string;
  title: string;
  author: string;
  publication_year: number;
  publisher: string;
  image: string;
  price: number;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (book: Book) => void;
  removeFromCart: (bookId: number) => void;
  updateQuantity: (bookId: number, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

export interface BooksResponse {
  data: Book[];
  meta: {
    total: number;
    totalPages: number;
    page: number;
  };
}