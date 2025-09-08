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

const SkeletonRow: React.FC = () => {
  return (
    <div className='rounded-2xl border border-dark/10 dark:border-white/10 overflow-hidden'>
      <div className='grid grid-cols-1 md:grid-cols-12 gap-0'>
        <div className='md:col-span-5'>
          <div className='w-full aspect-[16/10] md:h-full bg-black/10 dark:bg-white/10 animate-pulse' />
        </div>
        <div className='md:col-span-7 p-6'>
          <div className='h-6 w-2/3 bg-black/10 dark:bg-white/10 rounded animate-pulse' />
          <div className='mt-2 h-4 w-1/3 bg-black/10 dark:bg-white/10 rounded animate-pulse' />
          <div className='mt-6 flex items-center gap-8'>
            <div className='h-5 w-16 bg-black/10 dark:bg-white/10 rounded animate-pulse' />
            <div className='h-5 w-16 bg-black/10 dark:bg-white/10 rounded animate-pulse' />
            <div className='h-5 w-16 bg-black/10 dark:bg-white/10 rounded animate-pulse' />
          </div>
        </div>
      </div>
    </div>
  )
}

export { SkeletonCard, SkeletonRow }



