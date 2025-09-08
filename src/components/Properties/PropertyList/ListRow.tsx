"use client"
import { Icon } from '@iconify/react'
import { SimplifiedProperty } from '@/../utils/apis/properties'
import Link from 'next/link'
import { 
  Wifi, 
  Car, 
  Waves, 
  TreePine, 
  Dumbbell, 
  UtensilsCrossed, 
  Coffee, 
  Tv, 
  Snowflake, 
  Flame, 
  Shield, 
  Key,
  Home,
  Building,
  MapPin,
  Star,
  ArrowRight
} from 'lucide-react'

const ListRow: React.FC<{ item: SimplifiedProperty }> = ({ item }) => {
  const formattedPrice = typeof item.price !== 'undefined' && item.price !== null && item.price !== ''
    ? Math.floor(Number(item.price)).toLocaleString()
    : undefined
  const hasBedrooms = typeof item.bedrooms === 'number' ? item.bedrooms > 0 : false
  const hasBathrooms = typeof item.bathrooms === 'number'
    ? (item.bathrooms as number) > 0
    : (typeof item.bathrooms === 'string' ? (item.bathrooms.trim() !== '' && item.bathrooms.trim() !== '0') : false)
  const hasGuests = typeof item.maxGuests === 'number' ? item.maxGuests > 0 : false

  // Amenity icon mapping
  const getAmenityIcon = (amenityName: string) => {
    const name = amenityName.toLowerCase()
    if (name.includes('wifi') || name.includes('internet')) return Wifi
    if (name.includes('parking') || name.includes('garage')) return Car
    if (name.includes('pool') || name.includes('swimming')) return Waves
    if (name.includes('garden') || name.includes('outdoor')) return TreePine
    if (name.includes('gym') || name.includes('fitness')) return Dumbbell
    if (name.includes('restaurant') || name.includes('dining')) return UtensilsCrossed
    if (name.includes('cafe') || name.includes('coffee')) return Coffee
    if (name.includes('tv') || name.includes('television')) return Tv
    if (name.includes('ac') || name.includes('air conditioning')) return Snowflake
    if (name.includes('heating') || name.includes('fireplace')) return Flame
    if (name.includes('security') || name.includes('safe')) return Shield
    if (name.includes('key') || name.includes('access')) return Key
    if (name.includes('home') || name.includes('house')) return Home
    if (name.includes('building') || name.includes('apartment')) return Building
    if (name.includes('location') || name.includes('nearby')) return MapPin
    return Star // default icon
  }

  return (
    <div className='rounded-2xl border border-dark/10 dark:border-white/10 overflow-hidden'>
      <div className='grid grid-cols-1 md:grid-cols-12 gap-0'>
        <div className='md:col-span-5 relative w-full aspect-[16/10] md:aspect-auto md:h-full'>
          {item.imageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.imageUrl} alt={item.title} className='object-cover w-full h-full' />
          )}
        </div>
        <div className='md:col-span-7 p-6 flex flex-col justify-between gap-4'>
          <div className='flex items-start justify-between gap-4'>
            <div>
              <h3 className='text-xl font-medium text-black dark:text-white'>{item.title}</h3>
              <p className='text-base font-normal text-black/50 dark:text-white/50'>
                {[item.city, item.areaName].filter(Boolean).join(', ')}
              </p>
            </div>
            <div>
              {formattedPrice ? (
                <span className='text-base font-normal text-primary px-5 py-2 rounded-full bg-primary/10'>${formattedPrice}</span>
              ) : (
                <span className='text-sm font-normal text-primary px-4 py-1.5 rounded-full bg-primary/10'>Contact for pricing</span>
              )}
            </div>
          </div>
          {item.description && (
            <p className='text-sm text-dark/70 dark:text-white/70 line-clamp-4'>
              {item.description}
            </p>
          )}
          <div className='flex items-center gap-8'>
            {hasBedrooms && (
              <span className='flex items-center gap-2 text-sm mobile:text-base text-black dark:text-white'>
                <Icon icon={'solar:bed-linear'} width={20} height={20} /> {item.bedrooms} Beds
              </span>
            )}
            {hasBathrooms && (
              <span className='flex items-center gap-2 text-sm mobile:text-base text-black dark:text-white'>
                <Icon icon={'solar:bath-linear'} width={20} height={20} /> {item.bathrooms} Baths
              </span>
            )}
            {hasGuests && (
              <span className='flex items-center gap-2 text-sm mobile:text-base text-black dark:text-white'>
                <Icon icon={'ph:users'} width={20} height={20} /> {item.maxGuests} Guests
              </span>
            )}
          </div>
          {item.amenities && item.amenities.length > 0 && (
            <div className='flex flex-wrap items-center gap-3 mt-4'>
              {item.amenities.slice(0, 6).map((amenity, idx) => {
                const IconComponent = getAmenityIcon(amenity.name || '')
                return (
                  <div key={idx} className='flex items-center gap-1.5 text-xs text-dark/60 dark:text-white/60'>
                    <IconComponent size={14} />
                    <span>{amenity.name}</span>
                  </div>
                )
              })}
              {item.amenities.length > 6 && (
                <span className='text-xs text-dark/40 dark:text-white/40'>
                  +{item.amenities.length - 6} more
                </span>
              )}
            </div>
          )}
          <div className='flex justify-end mt-4'>
            <Link 
              href={`/properties/${item.slug}`}
              className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary hover:bg-dark text-white text-sm font-medium transition-colors duration-200'
            >
              View Details
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ListRow



