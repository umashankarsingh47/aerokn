'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const slides = [
  {
    id: 1,
    title: 'CyberOne',
    subtitle: 'Surveillance, Mapping & Delivery Drone',
    description: 'Advanced UAV technology for multiple applications',
    bgColor: 'from-red-900 via-red-800 to-dark-950',
    accentColor: 'text-red-400',
  },
  {
    id: 2,
    title: 'E-Series Pro',
    subtitle: 'Futuristic Farming Fundamentals',
    description: 'Revolutionizing agriculture with precision drone technology',
    bgColor: 'from-dark-900 via-dark-800 to-dark-950',
    accentColor: 'text-primary-400',
  },
  {
    id: 3,
    title: 'S-Series Pro',
    subtitle: 'Precision Agriculture Drone',
    description: 'Smart farming solutions for modern agriculture',
    bgColor: 'from-green-900 via-dark-800 to-dark-950',
    accentColor: 'text-green-400',
  },
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="relative h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${slide.bgColor}`} />
          
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary-500/30 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-primary-600/20 rounded-full blur-2xl animate-pulse delay-1000" />
          </div>

          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
            <div className="grid lg:grid-cols-2 gap-12 items-center w-full pt-20">
              <div className="carousel-slide">
                <p className={`${slide.accentColor} uppercase tracking-widest text-sm font-semibold mb-4`}>
                  Power Beyond Imagination
                </p>
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
                  {slide.title}
                </h1>
                <h2 className="text-2xl md:text-3xl font-medium text-gray-300 mb-6">
                  {slide.subtitle}
                </h2>
                <p className="text-lg text-gray-400 mb-8 max-w-lg">
                  {slide.description}
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="#products" className="btn-primary">
                    Know More
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link href="#contact" className="btn-outline">
                    Get Quote
                  </Link>
                </div>
              </div>

              <div className="hidden lg:flex justify-center items-center">
                <div className="relative w-full max-w-lg">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-transparent rounded-full blur-3xl" />
                  <div className="relative float-animation">
                    <div className="w-80 h-80 mx-auto bg-gradient-to-br from-dark-700 to-dark-900 rounded-3xl flex items-center justify-center shadow-2xl border border-dark-600">
                      <div className="text-center">
                        {slide.title === 'E-Series Pro' ? (
                          <div className="w-32 h-32 mx-auto rounded-2xl overflow-hidden mb-4">
                            <img
                              src="/images/eseriespro.png"
                              alt="E-Series Pro Drone"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : slide.title === 'S-Series Pro' ? (
                          <div className="w-32 h-32 mx-auto rounded-2xl overflow-hidden mb-4">
                            <img
                              src="/images/S-Series-Pro.png"
                              alt="S-Series Pro Drone"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : slide.title === 'CyberOne' ? (
                          <div className="w-32 h-32 mx-auto rounded-2xl overflow-hidden mb-4">
                            <img
                              src="/images/cyberonepro.png"
                              alt="CyberOne Drone"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mb-4">
                            <span className="text-6xl font-bold text-white">IW</span>
                          </div>
                        )}
                        <p className="text-xl font-semibold text-white">{slide.title}</p>
                        <p className="text-gray-400 text-sm mt-1">Drone Series</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
        <button
          onClick={prevSlide}
          className="w-12 h-12 bg-dark-800/80 hover:bg-primary-600 rounded-full flex items-center justify-center text-white transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide 
                  ? 'bg-primary-500 w-8' 
                  : 'bg-dark-600 hover:bg-dark-500'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
        
        <button
          onClick={nextSlide}
          className="w-12 h-12 bg-dark-800/80 hover:bg-primary-600 rounded-full flex items-center justify-center text-white transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  )
}
