import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ShoppingCart,
  Heart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
  Calendar,
  Building,
  Hash,
  Minus,
  Plus,
  Check,
  Loader2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useBookPrice } from '../context/BookPriceContext';
import { useState, useMemo } from 'react';
import { useQuery } from 'react-query';
import axios from 'axios';
import type { Book } from '../types';

export default function BookDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, items } = useCart();
  const { getPrice } = useBookPrice();
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const { data: bookData, isLoading, isError } = useQuery({
    queryKey: ['book', id],
    queryFn: async () => {
      const response = await axios.get<Book>(`${import.meta.env.VITE_API_URL}/books/${id}`);
      return response.data;
    },
    enabled: !!id,
  });

  // Add price from context to book data
  const book = useMemo(() => {
    if (!bookData) return null;
    return {
      ...bookData,
      price: getPrice(bookData.uuid)
    };
  }, [bookData, getPrice]);

  const isInCart = items.some((item) => item.book.uuid === Number(id));

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
      </div>
    );
  }

  if (isError || !book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Livro não encontrado</h2>
          <Link to="/" className="text-amber-600 hover:underline">
            Voltar para a página inicial
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(book);
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(book);
    }
    navigate('/cart');
  };

  
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/30 to-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-amber-600 transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Voltar
        </motion.button>
      </div>

      {/* Product Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="sticky top-24">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 shadow-2xl shadow-gray-300/50">
                <img
                  src={book.image || 'https://via.placeholder.com/400x600?text=Sem+Imagem'}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />

                {/* Action Buttons */}
                <div className="absolute top-6 right-6 flex flex-col gap-3">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsLiked(!isLiked)}
                    className={`p-3 rounded-2xl shadow-lg transition-colors ${
                      isLiked
                        ? 'bg-red-500 text-white'
                        : 'bg-white text-gray-700 hover:bg-red-500 hover:text-white'
                    }`}
                  >
                    <Heart className={`w-6 h-6 ${isLiked ? 'fill-current' : ''}`} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 bg-white rounded-2xl shadow-lg text-gray-700 hover:bg-amber-500 hover:text-white transition-colors"
                  >
                    <Share2 className="w-6 h-6" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Title & Author */}
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              {book.title}
            </h1>
            <p className="text-xl text-gray-600 mb-6">por {book.author}</p>

            {/* Price */}
            <div className="flex items-baseline gap-4 mb-6">
              <span className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                R$ {book.price.toFixed(2).replace('.', ',')}
              </span>
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-green-600 font-medium">Em estoque</span>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4 mb-8">
              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <span className="text-gray-700 font-medium">Quantidade:</span>
                <div className="flex items-center gap-3 bg-gray-100 rounded-xl p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-white rounded-lg transition-colors"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="w-10 text-center font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-white rounded-lg transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  disabled={isAdded}
                  className={`flex-1 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all duration-300 ${
                    isAdded
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-6 h-6" />
                      Adicionado!
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-6 h-6" />
                      {isInCart ? 'Adicionar Mais' : 'Adicionar ao Carrinho'}
                    </>
                  )}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleBuyNow}
                  className="flex-1 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-2xl shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40 transition-all duration-300"
                >
                  Comprar Agora
                </motion.button>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-2xl">
                <Truck className="w-8 h-8 text-amber-500 mb-2" />
                <span className="text-sm font-medium text-gray-900">Frete Grátis</span>
                <span className="text-xs text-gray-500">Acima de R$100</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-2xl">
                <Shield className="w-8 h-8 text-amber-500 mb-2" />
                <span className="text-sm font-medium text-gray-900">Compra Segura</span>
                <span className="text-xs text-gray-500">100% Protegido</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-2xl">
                <RotateCcw className="w-8 h-8 text-amber-500 mb-2" />
                <span className="text-sm font-medium text-gray-900">Devolução</span>
                <span className="text-xs text-gray-500">30 dias</span>
              </div>
            </div>

            {/* Book Details */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Detalhes do Livro</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-amber-500" />
                  <div>
                    <span className="text-xs text-gray-500 block">Ano de Publicação</span>
                    <span className="font-medium text-gray-900">{book.publication_year}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Building className="w-5 h-5 text-amber-500" />
                  <div>
                    <span className="text-xs text-gray-500 block">Editora</span>
                    <span className="font-medium text-gray-900">{book.publisher}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 col-span-2">
                  <Hash className="w-5 h-5 text-amber-500" />
                  <div>
                    <span className="text-xs text-gray-500 block">ISBN</span>
                    <span className="font-medium text-gray-900">{book.isbn}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
