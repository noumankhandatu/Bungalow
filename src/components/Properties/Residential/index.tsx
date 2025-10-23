import DynamicPropertyCard from '@/components/Home/Properties/Card/DynamicPropertyCard'
import { leBungalowData, dummyProperties } from '@/data/le-bungalow-data'

const ResidentialList: React.FC = () => {
  return (
    <section className='pt-0!'>
      <div className='container max-w-8xl mx-auto px-5 2xl:px-0'>
        <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10'>
          <div className=''>
            <DynamicPropertyCard item={leBungalowData} />
          </div>
          <div className=''>
            <DynamicPropertyCard item={dummyProperties[0]} />
          </div>
          <div className=''>
            <DynamicPropertyCard item={dummyProperties[1]} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ResidentialList
