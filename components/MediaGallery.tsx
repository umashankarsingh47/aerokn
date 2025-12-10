'use client'

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const mediaItems = [
  { id: 1, title: 'Photo 2', imageUrl: '/images/2.jpeg' },
  { id: 2, title: 'Photo 3', imageUrl: '/images/3.jpg' },
  { id: 3, title: 'Photo 4', imageUrl: '/images/4.PNG' },
  { id: 4, title: 'Photo 5', imageUrl: '/images/5.HEIC' },
  { id: 5, title: 'Photo 6', imageUrl: '/images/6.HEIC' },
  { id: 6, title: 'Photo 7', imageUrl: '/images/7.jpeg' },
  { id: 7, title: 'Photo 8', imageUrl: '/images/8.jpg' },
  { id: 8, title: 'Photo 9', imageUrl: '/images/9.HEIC' },
  { id: 9, title: 'Photo 10', imageUrl: '/images/10.jpg' },
  { id: 10, title: 'Photo 11', imageUrl: '/images/11.HEIC' },
  { id: 11, title: 'Photo 12', imageUrl: '/images/12.jpg' },
  { id: 12, title: 'Photo 13', imageUrl: '/images/13.heic' },
  { id: 13, title: 'Photo 14', imageUrl: '/images/14.JPG' },
  { id: 14, title: 'Photo 15', imageUrl: '/images/15.heic' },
  { id: 15, title: 'Photo 16', imageUrl: '/images/16.JPG' },
  { id: 16, title: 'Photo 17', imageUrl: '/images/17.jpg' },
  { id: 17, title: 'Photo 18', imageUrl: '/images/18.jpg' },
  { id: 18, title: 'Photo 19', imageUrl: '/images/19.jpg' },
  { id: 19, title: 'Photo 20', imageUrl: '/images/20.jpg' },
  { id: 20, title: 'Photo 21', imageUrl: '/images/21.jpg' },
  { id: 21, title: 'Photo 22', imageUrl: '/images/22.jpg' },
  { id: 22, title: 'Photo 23', imageUrl: '/images/23.jpg' },
  { id: 23, title: 'Photo 24', imageUrl: '/images/24.jpg' },
  { id: 24, title: 'Photo 25', imageUrl: '/images/25.jpg' },
  { id: 25, title: 'Photo 26', imageUrl: '/images/26.jpg' },
  { id: 26, title: 'Photo 27', imageUrl: '/images/27.JPG' },
  { id: 27, title: 'Logo', imageUrl: '/images/logo.jpg' },
]

export default function MediaGallery() {
  return (
    <section id="media" className="py-24 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="section-subtitle mb-3">Photo Gallery</p>
          <h2 className="section-title text-white">
            Explore Our Photo Gallery
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {mediaItems.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-video bg-gradient-to-br from-dark-800 to-dark-900 rounded-xl overflow-hidden card-hover"
            >
              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 to-transparent z-10" />
              <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                <p className="text-white text-sm font-medium truncate">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/media" className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-400 font-medium transition-colors">
            View All
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
