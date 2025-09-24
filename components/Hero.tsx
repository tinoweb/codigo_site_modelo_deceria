'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Star, Heart, ShoppingBag, Clock, Truck } from 'lucide-react'

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const slides = [
    {
      title: "Morango do Amor",
      subtitle: "O doce que conquistou corações",
      description: "Morangos frescos cobertos com chocolate belga e decorados com amor. Uma experiência única de sabor.",
      image: "/images/morango-amor-1.jpg",
      cta: "Peça o Seu Agora"
    },
    {
      title: "Doces Artesanais",
      subtitle: "Feitos com carinho e ingredientes selecionados",
      description: "Cada doce é uma obra de arte, preparado com técnicas artesanais e ingredientes premium.",
      image: "/images/doces-artesanais-1.jpg",
      cta: "Ver Catálogo"
    },
    {
      title: "Entrega Rápida",
      subtitle: "Fresquinho na sua porta",
      description: "Entregamos seus doces favoritos com rapidez e cuidado, mantendo toda a qualidade e sabor.",
      image: "/images/delivery-1.jpg",
      cta: "Fazer Pedido"
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [slides.length])

  const features = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Entrega Rápida",
      description: "Em até 60 minutos"
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Feito com Amor",
      description: "Ingredientes selecionados"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Qualidade Premium",
      description: "5 estrelas de avaliação"
    }
  ]

  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-100"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-primary-200 rounded-full opacity-20 animate-bounce-slow"></div>
      <div className="absolute bottom-20 left-10 w-24 h-24 bg-secondary-200 rounded-full opacity-20 animate-bounce-slow" style={{animationDelay: '1s'}}></div>
      
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium">
                <Star className="w-4 h-4 fill-current" />
                <span>Mais de 10.000 clientes satisfeitos</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                <span className="text-gradient">Delicatto Doceria</span>
                <br />
                <span className="text-gray-800">Doces que</span>
                <br />
                <span className="text-primary-600">Encantam</span>
              </h1>
              
              <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
                {slides[currentSlide].description}
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                  <div className="text-primary-600">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm">{feature.title}</h3>
                    <p className="text-gray-600 text-xs">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary flex items-center justify-center space-x-2 text-lg px-8 py-4">
                <ShoppingBag className="w-5 h-5" />
                <span>Peça Agora</span>
              </button>
              
              <button className="btn-secondary flex items-center justify-center space-x-2 text-lg px-8 py-4">
                <Heart className="w-5 h-5" />
                <span>Ver Cardápio</span>
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <div className="text-sm text-gray-600">
                <span className="font-semibold">4.9/5</span> • Mais de 500 avaliações
              </div>
            </div>
          </div>

          {/* Hero Image/Slider */}
          <div className="relative animate-slide-up">
            <div className="relative w-full h-96 lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              {/* Placeholder for hero image */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-16 h-16" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{slides[currentSlide].title}</h3>
                  <p className="text-lg opacity-90">{slides[currentSlide].subtitle}</p>
                </div>
              </div>
              
              {/* Slide Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide 
                        ? 'bg-white' 
                        : 'bg-white/50 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-4 -right-4 bg-white p-4 rounded-lg shadow-lg border border-gray-100">
              <div className="flex items-center space-x-2">
                <Truck className="w-5 h-5 text-primary-600" />
                <div>
                  <p className="text-sm font-semibold text-gray-800">Entrega Grátis</p>
                  <p className="text-xs text-gray-600">Pedidos acima de R$ 50</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-lg shadow-lg border border-gray-100">
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-red-500 fill-current" />
                <div>
                  <p className="text-sm font-semibold text-gray-800">Feito com Amor</p>
                  <p className="text-xs text-gray-600">Ingredientes premium</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
