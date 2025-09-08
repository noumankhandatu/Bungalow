"use client"
import { useEffect, useRef, useState } from 'react'
import Controls from './Controls'
import ListRow from './ListRow'
import { SkeletonCard, SkeletonRow } from './Skeletons'
import DynamicPropertyCard from '@/components/Home/Properties/Card/DynamicPropertyCard'
import { fetchProperties, SimplifiedProperty } from '@/../utils/apis/properties'

const PropertiesListing: React.FC = () => {
  const [items, setItems] = useState<SimplifiedProperty[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState<number>(1)
  const [totalPages, setTotalPages] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(9)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const gridRef = useRef<HTMLDivElement | null>(null)
  const [gridHeight, setGridHeight] = useState<number>(0)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetchProperties(page, pageSize)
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
  }, [page, pageSize])

  // Reset to first page when page size changes
  useEffect(() => {
    setPage(1)
  }, [pageSize])

  useEffect(() => {
    if (!loading && gridRef.current) {
      setGridHeight(gridRef.current.offsetHeight)
    }
  }, [loading, items])

  return (
    <section className="py-24">
      <div className='container max-w-8xl mx-auto px-5 2xl:px-0'>
        <Controls
          viewMode={viewMode}
          onChangeView={setViewMode}
          pageSize={pageSize}
          onChangePageSize={setPageSize}
        />
        {loading && (
          <div style={{ minHeight: gridHeight || undefined }}>
            {viewMode === 'grid' ? (
              <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10'>
                {Array.from({ length: pageSize }).map((_, idx) => (
                  <SkeletonCard key={idx} />
                ))}
              </div>
            ) : (
              <div className='grid grid-cols-1 gap-8'>
                {Array.from({ length: Math.min(pageSize, 6) }).map((_, idx) => (
                  <SkeletonRow key={idx} />
                ))}
              </div>
            )}
          </div>
        )}
        {error && !loading && (
          <p className='text-center text-red-500'>{error}</p>
        )}
        {!loading && !error && items.length === 0 && (
          <p className='text-center text-dark/50 dark:text-white/50'>No properties found.</p>
        )}
        {!loading && !error && items.length > 0 && (
          viewMode === 'grid' ? (
            <div ref={gridRef} className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10'>
              {items.map((item) => (
                <div key={item.id} className=''>
                  <DynamicPropertyCard item={item} />
                </div>
              ))}
            </div>
          ) : (
            <div ref={gridRef} className='grid grid-cols-1 gap-8'>
              {items.map((item) => (
                <ListRow key={item.id} item={item} />
              ))}
            </div>
          )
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

export default PropertiesListing
 
