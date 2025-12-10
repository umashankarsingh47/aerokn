'use client'

import { useState } from 'react'
import { ArrowRight, Map, Trees, Flame, AlertTriangle, Zap, ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'

const industries = [
  {
    id: 1,
    title: 'Mapping & Survey',
    subtitle: 'Surveillance, Mapping & Delivery Drone',
    icon: Map,
    features: ['Topographic Survey', '3D Mapping', 'Centimeter Level Accuracy', 'RTK Post Processing'],
    color: 'from-blue-900 to-dark-900',
  },
  {
    id: 2,
    title: 'Forest Monitoring',
    subtitle: 'Surveillance, Mapping & Delivery Drone',
    icon: Trees,
    features: ['Monitoring Forest Health', 'Water Level Monitoring', 'Soil Moisture Index', 'Wildlife Corridor Monitoring'],
    color: 'from-green-900 to-dark-900',
  },
  {
    id: 3,
    title: 'Fire Fighting',
    subtitle: 'Surveillance, Mapping & Delivery Drone',
    icon: Flame,
    features: ['Dropping Mechanism', 'High Power Flash', 'Thermal Scanning', 'Loud Speaker'],
    color: 'from-orange-900 to-dark-900',
  },
  {
    id: 4,
    title: 'Disaster Management',
    subtitle: 'Surveillance, Mapping & Delivery Drone',
    icon: AlertTriangle,
    features: ['Search & Rescue', 'Emergency Supplies Dropping', 'Damage Assessment', 'Real-time Monitoring'],
    color: 'from-red-900 to-dark-900',
  },
  {
    id: 5,
    title: 'Energy & Power',
    subtitle: 'Surveillance, Mapping & Delivery Drone',
    icon: Zap,
    features: ['Power Line Inspection', 'Fault Detection', 'Thermal Analysis', 'Remote Monitoring'],
    color: 'from-yellow-900 to-dark-900',
  },
]

export default function Industries() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % industries.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + industries.length) % industries.length)
  }

  const currentIndustry = industries[currentIndex]

  return (
    <section id="industries" className="py-24 bg-dark-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`relative bg-gradient-to-br ${currentIndustry.color} rounded-3xl overflow-hidden min-h-[500px]`}>
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          </div>

          <div className="relative p-8 md:p-12 lg:p-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">IW</span>
                  </div>
                  <span className="text-white/80">CyberOne</span>
                </div>

                <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  {currentIndustry.title}
                </h3>
                <p className="text-lg text-white/70 mb-2">VERSION</p>
                <p className="text-white/80 mb-8">{currentIndustry.subtitle}</p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  {currentIndustry.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                        <currentIndustry.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-white text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link href="#" className="btn-primary">
                  Know More
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              <div className="hidden lg:flex justify-center">
                <div className="w-80 h-80 bg-white/5 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                  <currentIndustry.icon className="w-32 h-32 text-white/50" />
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 right-8 flex items-center gap-4">
            <button
              onClick={prevSlide}
              className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all"
              aria-label="Previous industry"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="text-white">
              {currentIndex + 1} / {industries.length}
            </div>
            <button
              onClick={nextSlide}
              className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all"
              aria-label="Next industry"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
