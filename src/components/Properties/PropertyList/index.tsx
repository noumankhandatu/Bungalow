"use client"
import { useEffect, useRef, useState } from 'react'
import Controls from './Controls'
import { SkeletonCard, SkeletonRow } from './Skeletons'
import DynamicPropertyCard from '@/components/Home/Properties/Card/DynamicPropertyCard'
import ListPropertyRow from '@/components/Home/Properties/Card/ListPropertyRow'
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
                <ListPropertyRow key={item.id} item={item} />
              ))}
            </div>
          )
        )}
        <div className='flex items-center justify-end mt-10'>
          <nav className='inline-flex items-center gap-2 text-sm' aria-label='Pagination'>
            <button
              className='px-3 py-1.5 rounded-md border border-dark/10 dark:border-white/20 disabled:opacity-40'
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1 || loading}
            >
              Previous
            </button>
            {(() => {
              const items: React.ReactNode[] = []
              const makeBtn = (p: number, key?: string): React.ReactNode => (
                <button
                  key={key || p}
                  aria-current={p === page ? 'page' : undefined}
                  onClick={() => setPage(p)}
                  disabled={loading}
                  className={`min-w-8 h-8 px-2 rounded-md border border-dark/10 dark:border-white/20 ${p === page ? 'bg-primary text-white border-primary' : ''}`}
                >
                  {p}
                </button>
              )
              const makeEllipsis = (key: string): React.ReactNode => (
                <span key={key} className='px-1 text-dark/50 dark:text-white/50'>…</span>
              )
              const showRange = 1
              const left = Math.max(2, page - showRange)
              const right = Math.min(totalPages - 1, page + showRange)
              items.push(makeBtn(1, 'first'))
              if (left > 2) items.push(makeEllipsis('l'))
              for (let i = left; i <= right; i++) items.push(makeBtn(i))
              if (right < totalPages - 1) items.push(makeEllipsis('r'))
              if (totalPages > 1) items.push(makeBtn(totalPages, 'last'))
              return items
            })()}
            <button
              className='px-3 py-1.5 rounded-md border border-dark/10 dark:border-white/20 disabled:opacity-40'
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages || loading}
            >
              Next
            </button>
          </nav>
        </div>
      </div>
    </section>
  )
}

export default PropertiesListing
 
