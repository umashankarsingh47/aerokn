import { ArrowRight, Award, Users, Globe, Zap } from 'lucide-react'
import Link from 'next/link'

const stats = [
  { icon: Award, label: 'Years of Excellence', value: '5+' },
  { icon: Users, label: 'Happy Clients', value: '500+' },
  { icon: Globe, label: 'States Covered', value: '28' },
  { icon: Zap, label: 'Drones Deployed', value: '1000+' },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-dark-900 to-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-subtitle mb-3">About IndoWings</p>
            <h2 className="section-title text-white mb-6">
              <span className="gradient-text">Power Beyond</span> Imagination
            </h2>
            
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                Indo Wings Private Limited is India&apos;s Fastest Growing Drone & Anti Drone 
                Manufacturer company of Advanced Unmanned Aerial Vehicles (UAVs) & Anti-UAVs.
              </p>
              <p>
                Pioneer in providing drone services for various industries and setting high 
                standards in advancements of aerospace technology. Our expert-led R&D team 
                develops a wide range of market-leading Drones and Anti-Drone Systems.
              </p>
              <p>
                We are technical experts in the successful application of GIS solutions for 
                multiple sectors. Highly inspired and driven by the iconic Make in India 
                initiative to empower industries around the nation with the best of AI.
              </p>
            </div>

            <Link href="#contact" className="btn-primary mt-8">
              Know More
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-dark-800 to-dark-900 rounded-2xl p-6 border border-dark-700 card-hover text-center"
              >
                <div className="w-14 h-14 mx-auto bg-primary-600/20 rounded-xl flex items-center justify-center mb-4">
                  <stat.icon className="w-7 h-7 text-primary-500" />
                </div>
                <p className="text-4xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
