import { motion } from 'framer-motion';
import { Eye, Heart, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { generateBookPriceDiscounted } from '../lib/generateBookPriceDiscounted';
import type { Book } from '../types';

interface BookCardProps {
  book: Book;
  index?: number;
}

export default function BookCard({ book, index = 0 }: BookCardProps) {
  const { addToCart } = useCart();
  const [isLiked, setIsLiked] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    addToCart(book);
    setTimeout(() => setIsAdding(false), 600);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  const discount = generateBookPriceDiscounted()
  const discountedValue = (book.price * ((discount / 100) + 1)).toFixed(2)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <Link to={`/book/${book.uuid}`}>
        <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-200/50 hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-500 transform hover:-translate-y-2">
          {/* Image Container */}
          <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
            <img
              src={book.image || ''}
              alt={book.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Discount Badge */}
            {discount > 0 && (
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                className="absolute top-4 left-4 px-3 py-1.5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-sm font-bold rounded-full shadow-lg"
              >
                -{discount}%
              </motion.div>
            )}

            {/* Action Buttons */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleLike}
                className={`p-2.5 rounded-full shadow-lg transition-colors duration-300 ${
                  isLiked
                    ? 'bg-red-500 text-white'
                    : 'bg-white/90 text-gray-700 hover:bg-red-500 hover:text-white'
                }`}
              >
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
              </motion.button>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="p-2.5 bg-white/90 rounded-full shadow-lg text-gray-700"
              >
                <Eye className="w-5 h-5" />
              </motion.div>
            </div>

            {/* Quick Add Button */}
            <motion.button
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className={`absolute bottom-4 left-4 right-4 py-3 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 opacity-0 group-hover:opacity-100 ${
                'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/40 hover:shadow-xl'
              }`}
            >
              {isAdding ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}
                >
                  <ShoppingCart className="w-5 h-5" />
                </motion.div>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  <span>Adicionar</span>
                </>
              )}
            </motion.button>
          </div>

          {/* Content */}
          <div className="p-5">

            {/* Title */}
            <h3 className="font-bold text-gray-900 text-lg mb-1 line-clamp-1 group-hover:text-amber-600 transition-colors">
              {book.title}
            </h3>

            {/* Author */}
            <p className="text-gray-500 text-sm mb-3">{book.author}</p>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                R$ {book.price.toFixed(2).replace('.', ',')}
              </span>
              {discount !== 0 && (
                <span className="text-gray-400 text-sm line-through">
                  R$ {discountedValue.replace('.', ',')}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
