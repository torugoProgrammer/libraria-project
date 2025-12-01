import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart,
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  ShoppingBag,
  Tag,
  Truck,
  ArrowLeft,
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const shipping = totalPrice >= 100 ? 0 : 15.90;
  const finalTotal = totalPrice + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50/30 to-white flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-32 h-32 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <ShoppingCart className="w-16 h-16 text-amber-500" />
          </motion.div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Seu carrinho está vazio
          </h2>
          <p className="text-gray-600 mb-8">
            Parece que você ainda não adicionou nenhum livro ao carrinho. Explore nossa coleção e encontre sua próxima leitura!
          </p>
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-2xl shadow-xl shadow-amber-500/30 hover:shadow-2xl hover:shadow-amber-500/40 transition-all duration-300"
            >
              <ShoppingBag className="w-5 h-5" />
              Explorar Livros
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/30 to-white py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-amber-600 transition-colors mb-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Continuar Comprando
            </button>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Meu Carrinho
            </h1>
            <p className="text-gray-600 mt-1">
              {items.length} {items.length === 1 ? 'item' : 'itens'}
            </p>
          </div>
          <button
            onClick={clearCart}
            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
          >
            <Trash2 className="w-5 h-5" />
            <span className="hidden sm:inline">Limpar Carrinho</span>
          </button>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="popLayout">
              {items.map((item, index) => (
                <motion.div
                  key={item.book.uuid}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50, height: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  layout
                  className="bg-white rounded-3xl shadow-lg shadow-gray-200/50 p-4 lg:p-6 border border-gray-100"
                >
                  <div className="flex gap-4 lg:gap-6">
                    {/* Image */}
                    <Link to={`/book/${item.book.uuid}`} className="flex-shrink-0">
                      <div className="w-24 lg:w-32 aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100">
                        <img
                          src={item.book.image}
                          alt={item.book.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-4">
                        <div>
                          <Link
                            to={`/book/${item.book.uuid}`}
                            className="font-bold text-gray-900 text-lg hover:text-amber-600 transition-colors line-clamp-1"
                          >
                            {item.book.title}
                          </Link>
                          <p className="text-gray-500 text-sm">{item.book.author}</p>
                                                  </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeFromCart(item.book.uuid)}
                          className="p-2 h-fit text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </motion.button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        {/* Quantity */}
                        <div className="flex items-center gap-3 bg-gray-100 rounded-xl p-1">
                          <button
                            onClick={() => updateQuantity(item.book.uuid, item.quantity - 1)}
                            className="p-2 hover:bg-white rounded-lg transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.book.uuid, item.quantity + 1)}
                            className="p-2 hover:bg-white rounded-lg transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <div className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                            R$ {(item.book.price * item.quantity).toFixed(2).replace('.', ',')}
                          </div>
                          {item.quantity > 1 && (
                            <span className="text-sm text-gray-500">
                              R$ {item.book.price.toFixed(2).replace('.', ',')} cada
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 p-6 lg:p-8 sticky top-24 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Resumo do Pedido
              </h2>

              {/* Coupon */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Cupom de desconto"
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                  <button className="px-5 py-3 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 transition-colors">
                    Aplicar
                  </button>
                </div>
              </div>

              {/* Totals */}
              <div className="space-y-4 pb-6 border-b border-gray-200">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span className="flex items-center gap-2">
                    <Truck className="w-4 h-4" />
                    Frete
                  </span>
                  <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                    {shipping === 0 ? 'Grátis' : `R$ ${shipping.toFixed(2).replace('.', ',')}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-sm text-amber-600">
                    Faltam R$ {(100 - totalPrice).toFixed(2).replace('.', ',')} para frete grátis!
                  </p>
                )}
              </div>

              {/* Final Total */}
              <div className="flex justify-between items-center py-6">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  R$ {finalTotal.toFixed(2).replace('.', ',')}
                </span>
              </div>

              {/* Checkout Button */}
              <Link to="/checkout">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-2xl shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40 transition-all duration-300 flex items-center justify-center gap-3"
                >
                  Finalizar Compra
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>

              {/* Security Info */}
              <div className="mt-6 text-center text-sm text-gray-500">
                <p>🔒 Pagamento 100% seguro</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
