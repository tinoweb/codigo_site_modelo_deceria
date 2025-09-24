'use client'

import { useState } from 'react'
import { Heart, ShoppingBag, Star, Clock } from 'lucide-react'

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('todos')
  const [favorites, setFavorites] = useState<number[]>([])

  const categories = [
    { id: 'todos', name: 'Todos', count: 12 },
    { id: 'morango-amor', name: 'Morango do Amor', count: 4 },
    { id: 'chocolates', name: 'Chocolates', count: 5 },
    { id: 'bolos', name: 'Bolos', count: 3 },
  ]

  const products = [
    {
      id: 1,
      name: 'Morango do Amor Clássico',
      description: 'Morango fresco coberto com chocolate belga ao leite e decorado com chocolate branco',
      price: 25.90,
      originalPrice: 32.90,
      image: '/images/morango-classico.jpg',
      category: 'morango-amor',
      rating: 4.9,
      reviews: 156,
      prepTime: '30 min',
      isPopular: true,
      discount: 21
    },
    {
      id: 2,
      name: 'Morango do Amor Premium',
      description: 'Morango premium com chocolate belga 70% cacau e cobertura de pistache',
      price: 35.90,
      originalPrice: 42.90,
      image: '/images/morango-premium.jpg',
      category: 'morango-amor',
      rating: 5.0,
      reviews: 89,
      prepTime: '45 min',
      isPopular: false,
      discount: 16
    },
    {
      id: 3,
      name: 'Trufa de Chocolate Belga',
      description: 'Trufa artesanal com recheio cremoso de chocolate belga e cobertura de cacau',
      price: 18.90,
      originalPrice: 24.90,
      image: '/images/trufa-belga.jpg',
      category: 'chocolates',
      rating: 4.8,
      reviews: 203,
      prepTime: '20 min',
      isPopular: true,
      discount: 24
    },
    {
      id: 4,
      name: 'Bolo Red Velvet Individual',
      description: 'Bolo red velvet com cream cheese e decoração especial',
      price: 28.90,
      originalPrice: 35.90,
      image: '/images/red-velvet.jpg',
      category: 'bolos',
      rating: 4.7,
      reviews: 124,
      prepTime: '60 min',
      isPopular: false,
      discount: 19
    },
    {
      id: 5,
      name: 'Morango do Amor Branco',
      description: 'Morango com chocolate branco belga e raspas de limão siciliano',
      price: 29.90,
      originalPrice: 36.90,
      image: '/images/morango-branco.jpg',
      category: 'morango-amor',
      rating: 4.9,
      reviews: 178,
      prepTime: '35 min',
      isPopular: true,
      discount: 19
    },
    {
      id: 6,
      name: 'Brigadeiro Gourmet',
      description: 'Brigadeiro artesanal com chocolate 70% cacau e granulado belga',
      price: 15.90,
      originalPrice: 19.90,
      image: '/images/brigadeiro-gourmet.jpg',
      category: 'chocolates',
      rating: 4.6,
      reviews: 267,
      prepTime: '15 min',
      isPopular: false,
      discount: 20
    }
  ]

  const filteredProducts = activeCategory === 'todos' 
    ? products 
    : products.filter(product => product.category === activeCategory)

  const toggleFavorite = (productId: number) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  return (
    <section id="produtos" className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <ShoppingBag className="w-4 h-4" />
            <span>Nossos Produtos</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Doces que <span className="text-gradient">Conquistam</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Cada doce é preparado com ingredientes selecionados e muito carinho. 
            Descubra sabores únicos que vão despertar seus sentidos.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600 shadow-sm'
              }`}
            >
              {category.name}
              <span className="ml-2 text-sm opacity-75">({category.count})</span>
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              {/* Product Image */}
              <div className="relative h-64 bg-gradient-to-br from-primary-200 to-primary-400 overflow-hidden">
                {/* Placeholder for product image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
                    <Heart className="w-12 h-12 text-white" />
                  </div>
                </div>
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isPopular && (
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      POPULAR
                    </span>
                  )}
                  {product.discount > 0 && (
                    <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      -{product.discount}%
                    </span>
                  )}
                </div>

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors duration-200"
                >
                  <Heart 
                    className={`w-5 h-5 transition-colors duration-200 ${
                      favorites.includes(product.id) 
                        ? 'text-red-500 fill-current' 
                        : 'text-gray-600'
                    }`} 
                  />
                </button>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-white text-primary-600 px-6 py-2 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    Ver Detalhes
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary-600 transition-colors duration-200">
                    {product.name}
                  </h3>
                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{product.prepTime}</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>

                {/* Rating */}
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating) 
                            ? 'text-yellow-400 fill-current' 
                            : 'text-gray-300'
                        }`} 
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-gray-700">
                    {product.rating}
                  </span>
                  <span className="text-sm text-gray-500">
                    ({product.reviews} avaliações)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-primary-600">
                      R$ {product.price.toFixed(2).replace('.', ',')}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-sm text-gray-500 line-through">
                        R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                      </span>
                    )}
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button className="w-full btn-primary flex items-center justify-center space-x-2">
                  <ShoppingBag className="w-4 h-4" />
                  <span>Adicionar ao Carrinho</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="btn-secondary">
            Ver Mais Produtos
          </button>
        </div>
      </div>
    </section>
  )
}
