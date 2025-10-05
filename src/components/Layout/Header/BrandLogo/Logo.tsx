import Image from 'next/image'

const Logo: React.FC = () => {
  return (
    <>
      <Image
        src={'/images/header/dark-logo.svg?v=2'}
        alt='Villa Carmen'
        width={150}
        height={68}
        unoptimized={true}
        className='dark:hidden'
      />
      <Image
        src={'/images/header/logo.svg?v=2'}
        alt='Villa Carmen'
        width={150}
        height={68}
        unoptimized={true}
        className='dark:block hidden'
      />
    </>
  )
}

export default Logo
