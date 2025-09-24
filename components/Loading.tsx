'use client'

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="relative">
          {/* Spinner */}
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
          
          {/* Logo */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">D</span>
            </div>
          </div>
        </div>
        
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Carregando...
        </h2>
        <p className="text-gray-600">
          Preparando algo doce para você
        </p>
      </div>
    </div>
  )
}
