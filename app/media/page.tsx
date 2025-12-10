import MediaGallery from '@/components/MediaGallery'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function MediaPage() {
  return (
    <div className="min-h-screen bg-dark-950">
      <div className="pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-400 font-medium transition-colors">
            <ArrowLeft className="w-5 h-5" />
            View Less
          </Link>
        </div>
        <MediaGallery />
      </div>
    </div>
  )
}
