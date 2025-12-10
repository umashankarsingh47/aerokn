import { ArrowRight, Calendar } from 'lucide-react'
import Link from 'next/link'

const newsItems = [
  {
    id: 1,
    title: 'Price of agriculture drone in India',
    excerpt: 'Exploring the Cost-Effective Revolution: The Price of Agriculture Drones in India...',
    date: '29/04/2024',
    featured: true,
  },
  {
    id: 2,
    title: 'The Future of Farming',
    excerpt: 'In the ever-evolving world of agriculture, farmers are turning to cutting-edge technology to revolutionize their practices.',
    date: '28/03/2024',
    featured: false,
  },
  {
    id: 3,
    title: 'How Drones Impact Business In India?',
    excerpt: 'Drones have revolutionized various industries in India, expanding their range of applications...',
    date: '21/01/2024',
    featured: false,
  },
  {
    id: 4,
    title: 'Empowering Indian Agriculture: Unleashing The Potential Of Agricultural UAVs',
    excerpt: 'The agricultural sector in India is undergoing a transformative revolution...',
    date: '21/01/2024',
    featured: false,
  },
]

export default function News() {
  const featuredNews = newsItems.find(item => item.featured)
  const otherNews = newsItems.filter(item => !item.featured)

  return (
    <section id="news" className="py-24 bg-gradient-to-b from-dark-900 to-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="section-subtitle mb-3">Latest News</p>
          <h2 className="section-title text-white">
            With strong leadership and deep connections in the industry
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {featuredNews && (
            <Link 
              href="#"
              className="group bg-gradient-to-br from-dark-800 to-dark-900 rounded-2xl overflow-hidden card-hover border border-dark-700"
            >
              <div className="aspect-video bg-gradient-to-br from-primary-900/30 to-dark-900 flex items-center justify-center">
                <div className="w-32 h-32 bg-gradient-to-br from-dark-700 to-dark-800 rounded-2xl flex items-center justify-center">
                  <span className="text-4xl font-bold text-primary-500">IW</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                  <Calendar className="w-4 h-4" />
                  {featuredNews.date}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-500 transition-colors">
                  {featuredNews.title}
                </h3>
                <p className="text-gray-400">
                  {featuredNews.excerpt}
                </p>
              </div>
            </Link>
          )}

          <div className="space-y-6">
            {otherNews.map((news) => (
              <Link
                key={news.id}
                href="#"
                className="group flex gap-4 bg-dark-800/50 rounded-xl p-4 card-hover border border-dark-700/50"
              >
                <div className="w-24 h-24 flex-shrink-0 bg-gradient-to-br from-dark-700 to-dark-800 rounded-xl flex items-center justify-center">
                  <span className="text-xl font-bold text-primary-500">IW</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
                    <Calendar className="w-3 h-3" />
                    {news.date}
                  </div>
                  <h3 className="text-white font-semibold mb-2 group-hover:text-primary-500 transition-colors line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-gray-400 text-sm line-clamp-2">
                    {news.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Link href="#" className="btn-primary">
            View All News
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
