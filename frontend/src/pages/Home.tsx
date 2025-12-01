/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Filter, Grid3X3, LayoutGrid, SlidersHorizontal, Sparkles, TrendingUp } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useQuery } from 'react-query';
import BookCard from '../components/BookCard';
import Pagination from '../components/Pagination';
import { categories, priceRanges } from '../data/books';
import { useBookPrice } from '../context/BookPriceContext';
import type { BooksResponse } from '../types';

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedPriceRange, setSelectedPriceRange] = useState(0);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [gridCols, setGridCols] = useState<2 | 3 | 4>(3);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const { getPrice } = useBookPrice();
  const {data: books, isLoading} = useQuery({
    queryKey: ['books', currentPage, itemsPerPage],
    queryFn: async () => await axios.get<BooksResponse>(`${import.meta.env.VITE_API_URL}/books?page=${currentPage}&limit=${itemsPerPage}`)
  });
  // Use backend data directly with price from context
  const paginatedBooks = useMemo(() => {
    return (books?.data.data || []).map(b => ({
      ...b,
      price: getPrice(b.uuid)
    }));
  }, [books, getPrice]);

const sortOptions = [
    { value: 'featured', label: 'Destaques', icon: Sparkles },
    { value: 'newest', label: 'Mais Recentes', icon: Clock },
    { value: 'price-asc', label: 'Menor Preço', icon: TrendingUp },
    { value: 'price-desc', label: 'Maior Preço', icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 py-20 lg:py-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1920')] bg-cover bg-center opacity-10" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4" />
            Mais de 200.000 títulos disponíveis
          </motion.span>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Descubra o Mundo
            <br />
            <span className="text-amber-200">Através dos Livros</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-8">
            Explore nossa coleção curada de clássicos atemporais, best-sellers e obras raras. Sua próxima aventura literária está a um clique de distância.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <button className="px-8 py-4 bg-white text-amber-600 font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              Explorar Catálogo
            </button>
            <button className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-bold rounded-2xl border-2 border-white/30 hover:bg-white/30 transition-all duration-300">
              Ver Ofertas
            </button>
          </motion.div>
        </motion.div>

        {/* Floating Books */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute -bottom-10 right-20 w-32 h-48 bg-gradient-to-br from-amber-200 to-orange-300 rounded-lg shadow-2xl rotate-12 opacity-80"
        />
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute -bottom-5 right-56 w-28 h-40 bg-gradient-to-br from-rose-200 to-pink-300 rounded-lg shadow-2xl -rotate-6 opacity-80"
        />
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2"
            >
              Nosso Catálogo
            </motion.h2>
            <p className="text-gray-600">
              {books?.data.meta?.total || 0} livros encontrados
            </p>
          </div>

          {/* View Options & Filters Toggle */}
          <div className="flex items-center gap-4">
            {/* Grid Size Toggle */}
            <div className="hidden lg:flex items-center gap-2 bg-gray-100 p-1 rounded-xl">
              <button
                onClick={() => setGridCols(2)}
                className={`p-2 rounded-lg transition-colors ${gridCols === 2 ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setGridCols(3)}
                className={`p-2 rounded-lg transition-colors ${gridCols === 3 ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setGridCols(4)}
                className={`p-2 rounded-lg transition-colors ${gridCols === 4 ? 'bg-white shadow-sm' : 'hover:bg-gray-200'}`}
              >
                <div className="grid grid-cols-2 gap-0.5 w-5 h-5">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-2 h-2 bg-current rounded-sm" />
                  ))}
                </div>
              </button>
            </div>

            {/* Filter Toggle */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-300 ${
                showFilters
                  ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <SlidersHorizontal className="w-5 h-5" />
              Filtros
            </motion.button>
          </div>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 p-6 lg:p-8 mb-10 border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Categories */}
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-4">
                      <Filter className="w-5 h-5 text-amber-500" />
                      Categorias
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((category: any) => (
                        <button
                          key={category}
                          onClick={() => setSelectedCategory(category)}
                          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                            selectedCategory === category
                              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-4">
                      <TrendingUp className="w-5 h-5 text-amber-500" />
                      Faixa de Preço
                    </h3>
                    <div className="space-y-2">
                      {priceRanges.map((range, index) => (
                        <label
                          key={range.label}
                          className="flex items-center gap-3 cursor-pointer group"
                        >
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                              selectedPriceRange === index
                                ? 'border-amber-500 bg-amber-500'
                                : 'border-gray-300 group-hover:border-amber-400'
                            }`}
                          >
                            {selectedPriceRange === index && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-2 h-2 bg-white rounded-full"
                              />
                            )}
                          </div>
                          <span
                            onClick={() => setSelectedPriceRange(index)}
                            className="text-gray-700 group-hover:text-amber-600 transition-colors"
                          >
                            {range.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Sort By */}
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-4">
                      <Sparkles className="w-5 h-5 text-amber-500" />
                      Ordenar por
                    </h3>
                    <div className="space-y-2">
                      {sortOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setSortBy(option.value as SortOption)}
                          className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-left transition-all duration-300 ${
                            sortBy === option.value
                              ? 'bg-amber-50 text-amber-700 font-medium'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <option.icon className={`w-4 h-4 ${sortBy === option.value ? 'text-amber-500' : 'text-gray-400'}`} />
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Books Grid */}
        <div
          className={`grid gap-6 lg:gap-8 ${
            gridCols === 2
              ? 'grid-cols-1 sm:grid-cols-2'
              : gridCols === 3
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {paginatedBooks.map((book, index) => (
              <BookCard key={book.uuid} book={book} index={index} />
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {paginatedBooks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Filter className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Nenhum livro encontrado
            </h3>
            <p className="text-gray-600 mb-6">
              Tente ajustar os filtros para encontrar o que procura.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('Todos');
                setSelectedPriceRange(0);
              }}
              className="px-6 py-3 bg-amber-500 text-white font-medium rounded-xl hover:bg-amber-600 transition-colors"
            >
              Limpar Filtros
            </button>
          </motion.div>
        )}
        {/* Pagination */}
        {!isLoading && paginatedBooks.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={books?.data.meta?.totalPages || 1}
            total={books?.data.meta?.total || 0}
            itemsPerPage={itemsPerPage}
            onPageChange={setCurrentPage}
            onItemsPerPageChange={(newItemsPerPage) => {
              setItemsPerPage(newItemsPerPage);
              setCurrentPage(1);
            }}
          />
        )}
      </main>
    </div>
  );
}
