'use client'

import { useState, useEffect } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: "Maria Santos",
      location: "São Paulo, SP",
      rating: 5,
      comment: "O Morango do Amor é simplesmente perfeito! Já pedi várias vezes e sempre supera minhas expectativas. A qualidade é excepcional e o sabor é único.",
      product: "Morango do Amor Premium",
      avatar: "MS"
    },
    {
      id: 2,
      name: "João Silva",
      location: "Guarulhos, SP",
      rating: 5,
      comment: "Descobri a Delicatto através de uma amiga e me apaixonei! Os doces são artesanais de verdade, você sente o carinho em cada detalhe. Recomendo demais!",
      product: "Trufa de Chocolate Belga",
      avatar: "JS"
    },
    {
      id: 3,
      name: "Ana Costa",
      location: "Osasco, SP",
      rating: 5,
      comment: "Fiz um pedido para o aniversário da minha filha e foi um sucesso total! Todos elogiaram os doces. A entrega foi super rápida e tudo chegou perfeito.",
      product: "Bolo Red Velvet Individual",
      avatar: "AC"
    },
    {
      id: 4,
      name: "Carlos Oliveira",
      location: "Santo André, SP",
      rating: 5,
      comment: "Atendimento nota 10! Fiz um pedido personalizado e eles foram super atenciosos. Os doces ficaram lindos e deliciosos. Virei cliente fiel!",
      product: "Brigadeiro Gourmet",
      avatar: "CO"
    },
    {
      id: 5,
      name: "Fernanda Lima",
      location: "São Bernardo, SP",
      rating: 5,
      comment: "A qualidade dos ingredientes é impressionante! Você sente que é tudo fresquinho e feito com muito cuidado. Melhor doceria da região!",
      product: "Morango do Amor Branco",
      avatar: "FL"
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index)
  }

  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 to-primary-100">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary-200 text-primary-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Quote className="w-4 h-4" />
            <span>Depoimentos</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            O que nossos <span className="text-gradient">Clientes</span> dizem
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Mais de 10.000 clientes já provaram nossos doces. Veja o que eles têm a dizer!
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 relative overflow-hidden">
            {/* Quote Icon */}
            <div className="absolute top-6 left-6 text-primary-200">
              <Quote className="w-16 h-16" />
            </div>

            {/* Testimonial Content */}
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-6 h-6 text-yellow-400 fill-current" 
                  />
                ))}
              </div>

              <blockquote className="text-xl md:text-2xl text-gray-700 text-center leading-relaxed mb-8 font-medium">
                "{testimonials[currentTestimonial].comment}"
              </blockquote>

              <div className="text-center">
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {testimonials[currentTestimonial].avatar}
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-gray-800 text-lg">
                      {testimonials[currentTestimonial].name}
                    </div>
                    <div className="text-gray-600">
                      {testimonials[currentTestimonial].location}
                    </div>
                  </div>
                </div>
                
                <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium">
                  <span>Produto: {testimonials[currentTestimonial].product}</span>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-gray-600 hover:text-primary-600 hover:shadow-xl transition-all duration-200"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-gray-600 hover:text-primary-600 hover:shadow-xl transition-all duration-200"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial 
                    ? 'bg-primary-600 w-8' 
                    : 'bg-primary-300 hover:bg-primary-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
            <div className="text-3xl font-bold text-primary-600 mb-2">4.9★</div>
            <div className="text-gray-600">Avaliação Média</div>
            <div className="text-sm text-gray-500 mt-1">Baseado em 500+ avaliações</div>
          </div>
          
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
            <div className="text-3xl font-bold text-primary-600 mb-2">98%</div>
            <div className="text-gray-600">Clientes Satisfeitos</div>
            <div className="text-sm text-gray-500 mt-1">Recomendariam nossos doces</div>
          </div>
          
          <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
            <div className="text-3xl font-bold text-primary-600 mb-2">10k+</div>
            <div className="text-gray-600">Pedidos Entregues</div>
            <div className="text-sm text-gray-500 mt-1">Em toda a Grande São Paulo</div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Faça parte dessa família doce!
          </h3>
          <p className="text-gray-600 mb-6">
            Junte-se aos milhares de clientes que já provaram nossos doces especiais.
          </p>
          <button className="btn-primary text-lg px-8 py-4">
            Fazer Meu Pedido Agora
          </button>
        </div>
      </div>
    </section>
  )
}
