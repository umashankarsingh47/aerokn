import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const applications = [
  {
    id: 1,
    title: 'Enterprise',
    subtitle: 'Drone Solutions for a New Generation of Work',
    gradient: 'from-blue-600 via-blue-700 to-blue-900',
    image: 'Industry',
  },
  {
    id: 2,
    title: 'Agriculture',
    subtitle: 'Efficient and Intelligent Agricultural Solution',
    gradient: 'from-green-600 via-green-700 to-green-900',
    image: 'Agriculture',
  },
]

export default function Applications() {
  return (
    <section className="py-24 bg-gradient-to-b from-dark-950 to-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="section-subtitle mb-3">Applications</p>
          <h2 className="section-title text-white">
            Discover the range of Applications across various fields
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {applications.map((app) => (
            <div
              key={app.id}
              className={`relative bg-gradient-to-br ${app.gradient} rounded-3xl overflow-hidden min-h-[400px] card-hover group`}
            >
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/20 rounded-full blur-3xl" />
              </div>

              <div className="relative p-8 md:p-12 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    {app.title}
                  </h3>
                  <p className="text-white/80 text-lg max-w-sm">
                    {app.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-8">
                  <Link 
                    href="#products"
                    className="inline-flex items-center gap-2 text-white font-medium hover:gap-4 transition-all"
                  >
                    Know More
                    <ArrowRight className="w-5 h-5" />
                  </Link>

                  <div className="w-32 h-32 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                    <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">IW</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
