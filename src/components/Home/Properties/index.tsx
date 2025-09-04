'use client'
import { Icon } from '@iconify/react'
// import PropertyCard from './Card/Card'
import DynamicPropertyCard from './Card/DynamicPropertyCard'
import { useEffect, useState } from 'react'
import { fetchProperties, SimplifiedProperty } from '@/../utils/apis/properties'
import { useRef } from 'react'

const Properties: React.FC = () => {
  const [items, setItems] = useState<SimplifiedProperty[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState<number>(1)
  const [totalPages, setTotalPages] = useState<number>(1)
  const gridRef = useRef<HTMLDivElement | null>(null)
  const [gridHeight, setGridHeight] = useState<number>(0)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetchProperties(page, 6)
      .then((res) => {
        if (!mounted) return
        setItems(res.items)
        setTotalPages(res.pagination?.totalPages || 1)
      })
      .catch((e) => setError(e?.message || 'Failed to load properties'))
      .finally(() => setLoading(false))
    return () => {
      mounted = false
    }
  }, [page])

  useEffect(() => {
    if (!loading && gridRef.current) {
      setGridHeight(gridRef.current.offsetHeight)
    }
  }, [loading, items])

  return (
    <section>
      <div className='container max-w-8xl mx-auto px-5 2xl:px-0'>
        <div className='mb-16 flex flex-col gap-3 '>
          <div className='flex gap-2.5 items-center justify-center'>
            <span>
              <Icon
                icon={'ph:house-simple-fill'}
                width={20}
                height={20}
                className='text-primary'
              />
            </span>
            <p className='text-base font-semibold text-dark/75 dark:text-white/75'>
              Properties
            </p>
          </div>
          <h2 className='text-40 lg:text-52 font-medium text-black dark:text-white text-center tracking-tight leading-11 mb-2'>
            Discover inspiring designed homes.
          </h2>
          <p className='text-xm font-normal text-black/50 dark:text-white/50 text-center'>
            Curated homes where elegance, style, and comfort unite.
          </p>
        </div>
        {loading && (
          <div style={{ minHeight: gridHeight || undefined }}>
            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10'>
              {Array.from({ length: 6 }).map((_, idx) => (
                <SkeletonCard key={idx} />
              ))}
            </div>
          </div>
        )}
        {error && !loading && (
          <p className='text-center text-red-500'>{error}</p>
        )}
        {!loading && !error && items.length === 0 && (
          <p className='text-center text-dark/50 dark:text-white/50'>No properties found.</p>
        )}
        {!loading && !error && items.length > 0 && (
          <div ref={gridRef} className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10'>
            {items.map((item) => (
              <div key={item.id} className=''>
                <DynamicPropertyCard item={item} />
              </div>
            ))}
          </div>
        )}
        <div className='flex items-center justify-center gap-3 mt-10'>
          <button
            className='px-4 py-2 rounded-full border border-dark/10 dark:border-white/20 disabled:opacity-50'
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1 || loading}
          >
            Prev
          </button>
          <span className='text-sm text-dark/60 dark:text-white/60'>
            Page {page} of {totalPages}
          </span>
          <button
            className='px-4 py-2 rounded-full border border-dark/10 dark:border-white/20 disabled:opacity-50'
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages || loading}
          >
            Next
          </button>
        </div>
      </div>
    </section>
  )
}

export default Properties

const SkeletonCard: React.FC = () => {
  return (
    <div className='relative rounded-2xl border border-dark/10 dark:border-white/10'>
      <div className='overflow-hidden rounded-t-2xl'>
        <div className='relative w-full aspect-[16/10] bg-black/5 dark:bg-white/5 animate-pulse' />
      </div>
      <div className='p-6'>
        <div className='flex flex-col mobile:flex-row gap-5 mobile:gap-0 justify-between mb-6'>
          <div className='w-full'>
            <div className='h-6 w-2/3 bg-black/10 dark:bg-white/10 rounded animate-pulse' />
            <div className='mt-2 h-4 w-1/2 bg-black/10 dark:bg-white/10 rounded animate-pulse' />
          </div>
          <div>
            <div className='h-8 w-24 bg-primary/10 rounded-full animate-pulse' />
          </div>
        </div>
        <div className='flex items-start gap-8'>
          <div className='h-5 w-16 bg-black/10 dark:bg-white/10 rounded animate-pulse' />
          <div className='h-5 w-16 bg-black/10 dark:bg-white/10 rounded animate-pulse' />
          <div className='h-5 w-16 bg-black/10 dark:bg-white/10 rounded animate-pulse' />
        </div>
      </div>
    </div>
  )
}
