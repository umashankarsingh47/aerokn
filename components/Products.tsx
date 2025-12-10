'use client'

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const products = [
  {
    id: 1,
    name: 'CyberOne Lite',
    tagline: 'POWER BEYOND IMAGINATION',
    category: 'Surveillance, Mapping & Delivery Drone',
    color: 'from-gray-800 to-gray-900',
    accent: 'bg-primary-500',
  },
  {
    id: 2,
    name: 'CyberOne Pro',
    tagline: 'POWER BEYOND IMAGINATION',
    category: 'Surveillance, Mapping & Delivery Drone',
    color: 'from-gray-800 to-gray-900',
    accent: 'bg-blue-500',
  },
  {
    id: 3,
    name: 'CyberOne Max',
    tagline: 'POWER BEYOND IMAGINATION',
    category: 'Surveillance, Mapping & Delivery Drone',
    color: 'from-gray-800 to-gray-900',
    accent: 'bg-purple-500',
  },
  {
    id: 4,
    name: 'Trainer Drone',
    tagline: 'POWER BEYOND IMAGINATION',
    category: 'Training & Education Drone',
    color: 'from-gray-800 to-gray-900',
    accent: 'bg-green-500',
  },
  {
    id: 5,
    name: 'S-Series Pro',
    tagline: 'PRECISION AGRICULTURE DRONE',
    category: 'Agriculture Drone',
    color: 'from-gray-800 to-gray-900',
    accent: 'bg-yellow-500',
  },
  {
    id: 6,
    name: 'E-Series Pro',
    tagline: 'FUTURISTIC FARMING FUNDAMENTALS',
    category: 'Agriculture Drone',
    color: 'from-gray-800 to-gray-900',
    accent: 'bg-orange-500',
  },
]

export default function Products() {
  return (
    <section id="products" className="py-24 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="section-subtitle mb-3">The Concepts of Power and Performance</p>
          <h2 className="section-title text-white">Sleek Design</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className={`group relative bg-gradient-to-br ${product.color} rounded-2xl overflow-hidden card-hover border border-dark-700`}
            >
              <div className={`absolute top-0 left-0 w-full h-1 ${product.accent}`} />
              
              <div className="p-8">
                <p className="text-gray-400 text-sm mb-2">{product.category}</p>
                
                <div className="h-48 flex items-center justify-center mb-6">
                  {product.name === 'CyberOne Lite' ? (
                    <div className="w-40 h-40 rounded-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300">
                      <img
                        src="/images/cyberonelite.png"
                        alt="CyberOne Lite Drone"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : product.name === 'CyberOne Pro' ? (
                    <div className="w-40 h-40 rounded-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300">
                      <img
                        src="/images/cyberonepro.png"
                        alt="CyberOne Pro Drone"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : product.name === 'CyberOne Max' ? (
                    <div className="w-40 h-40 rounded-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300">
                      <img
                        src="/images/max.png"
                        alt="CyberOne Max Drone"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : product.name === 'Trainer Drone' ? (
                    <div className="w-40 h-40 rounded-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300">
                      <img
                        src="/images/training-drone-front.png"
                        alt="Trainer Drone"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : product.name === 'S-Series Pro' ? (
                    <div className="w-40 h-40 rounded-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300">
                      <img
                        src="/images/S-Series-Pro.png"
                        alt="S-Series Pro Drone"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : product.name === 'E-Series Pro' ? (
                    <div className="w-40 h-40 rounded-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300">
                      <img
                        src="/images/eseriespro.png"
                        alt="E-Series Pro Drone"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-40 h-40 bg-gradient-to-br from-dark-600 to-dark-800 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <div className="text-center">
                        <div className={`w-16 h-16 mx-auto ${product.accent} rounded-xl flex items-center justify-center mb-2`}>
                          <span className="text-2xl font-bold text-white">IW</span>
                        </div>
                        <p className="text-xs text-gray-400">Drone</p>
                      </div>
                    </div>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
                <p className="text-xs text-primary-400 uppercase tracking-wider mb-4">
                  {product.tagline}
                </p>

                <Link 
                  href="#"
                  className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-400 font-medium transition-colors"
                >
                  Know More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
