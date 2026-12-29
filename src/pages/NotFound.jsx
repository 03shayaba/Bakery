import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyCakeStandIllustration } from '../components/common/BakeryIllustrations'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export default function NotFound() {
  useDocumentMeta('Page Not Found')

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
      <EmptyCakeStandIllustration className="h-48 w-48" />
      <p className="mt-2 font-script text-3xl text-rose">Oh crumbs!</p>
      <h1 className="mt-1 font-serif text-4xl font-semibold text-chocolate sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-cocoa">
        Looks like someone already grabbed the last slice from this page. Let&apos;s head back to the display counter.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-burgundy px-7 py-3 text-sm font-medium text-ivory hover:bg-burgundy-dark"
        >
          Back to Home
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/menu"
          className="inline-flex items-center rounded-full border border-burgundy px-7 py-3 text-sm font-medium text-burgundy hover:bg-blush/40"
        >
          Browse Menu
        </Link>
      </div>
    </div>
  )
}
