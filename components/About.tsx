'use client'

import { Heart, Award, Users, Clock, ChefHat, Sparkles } from 'lucide-react'

export default function About() {
  const stats = [
    {
      icon: <Users className="w-8 h-8" />,
      number: "10.000+",
      label: "Clientes Satisfeitos",
      description: "Pessoas que já provaram nossos doces"
    },
    {
      icon: <Award className="w-8 h-8" />,
      number: "5",
      label: "Anos de Experiência",
      description: "Aperfeiçoando receitas artesanais"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      number: "50+",
      label: "Receitas Exclusivas",
      description: "Criadas com muito amor e carinho"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      number: "30min",
      label: "Tempo Médio de Entrega",
      description: "Fresquinho na sua porta"
    }
  ]

  const values = [
    {
      icon: <ChefHat className="w-12 h-12" />,
      title: "Artesanal",
      description: "Cada doce é preparado à mão com técnicas tradicionais e ingredientes selecionados."
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Feito com Amor",
      description: "Colocamos carinho em cada detalhe, desde a escolha dos ingredientes até a entrega."
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: "Qualidade Premium",
      description: "Utilizamos apenas ingredientes de primeira qualidade para garantir o melhor sabor."
    }
  ]

  return (
    <section id="sobre" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Heart className="w-4 h-4" />
            <span>Nossa História</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Sobre a <span className="text-gradient">Delicatto</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Uma história de paixão pelos doces que começou em casa e conquistou milhares de corações.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Story Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              Uma Receita de <span className="text-primary-600">Sucesso</span>
            </h3>
            
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                A Delicatto Doceria nasceu do sonho de transformar momentos especiais em memórias ainda mais doces. 
                Começamos em 2019, em uma pequena cozinha, com a paixão de criar doces únicos e irresistíveis.
              </p>
              
              <p>
                Nosso carro-chefe, o famoso <strong className="text-primary-600">"Morango do Amor"</strong>, 
                foi criado especialmente para o Dia dos Namorados e se tornou um sucesso absoluto, 
                conquistando o coração de milhares de pessoas.
              </p>
              
              <p>
                Hoje, somos referência em doces artesanais, sempre mantendo o compromisso com a qualidade, 
                o sabor autêntico e o atendimento personalizado que nos trouxe até aqui.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="btn-primary">
                Conheça Nossa Cozinha
              </button>
              <button className="btn-secondary">
                Ver Depoimentos
              </button>
            </div>
          </div>

          {/* Story Image */}
          <div className="relative">
            <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              {/* Placeholder for story image */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ChefHat className="w-16 h-16" />
                  </div>
                  <h4 className="text-2xl font-bold mb-2">Nossa Cozinha</h4>
                  <p className="text-lg opacity-90">Onde a magia acontece</p>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-white p-4 rounded-lg shadow-lg border border-gray-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">4.9★</div>
                <div className="text-sm text-gray-600">Avaliação média</div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-lg shadow-lg border border-gray-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">100%</div>
                <div className="text-sm text-gray-600">Artesanal</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-primary-50 transition-colors duration-300">
              <div className="text-primary-600 flex justify-center mb-4">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">
                {stat.number}
              </div>
              <div className="text-lg font-semibold text-gray-700 mb-2">
                {stat.label}
              </div>
              <div className="text-sm text-gray-600">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-3xl p-8 lg:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              Nossos <span className="text-primary-600">Valores</span>
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Os princípios que guiam cada doce que criamos e cada sorriso que proporcionamos.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="text-primary-600 flex justify-center mb-4">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-3">
                  {value.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-6">
            Conheça Nossa <span className="text-primary-600">Equipe</span>
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { name: "Maria Silva", role: "Chef Confeiteira", experience: "15 anos" },
              { name: "João Santos", role: "Especialista em Chocolates", experience: "10 anos" },
              { name: "Ana Costa", role: "Criadora do Morango do Amor", experience: "8 anos" }
            ].map((member, index) => (
              <div key={index} className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ChefHat className="w-12 h-12 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h4>
                <p className="text-primary-600 font-medium mb-1">{member.role}</p>
                <p className="text-sm text-gray-600">{member.experience} de experiência</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
