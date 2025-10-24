import Image from "next/image";

const Logo: React.FC<{
  isHomepage: boolean;
  sticky: boolean;
  IsPropertyPage: boolean;
}> = ({ isHomepage, sticky, IsPropertyPage }) => {
  return (
    <>
      {/* {IsPropertyPage ? (
        <Image
          src="/svg/logo.svg"
          alt="Le Bungalow"
          width={150}
          height={68}
          unoptimized={true}
          className={`dark:hidden`}
        />
      ) : (
        <Image
          src={isHomepage && sticky ? "/svg/logo.svg" : "/svg/logo-white.svg"}
          alt="Le Bungalow"
          width={150}
          height={68}
          unoptimized={true}
          className={`dark:hidden`}
        />
      )}
      {IsPropertyPage ? (
        <Image
          src={"/svg/logo-white.svg"}
          alt="Le Bungalow"
          width={150}
          height={68}
          unoptimized={true}
          className={`dark:block hidden`}
        />
      ) : (
        <Image
          src={
            isHomepage && sticky ? "/svg/logo-white.svg" : "/svg/logo-white.svg"
          }
          alt="Le Bungalow"
          width={150}
          height={68}
          unoptimized={true}
          className={`dark:block hidden`}
        />
      )} */}
      {!sticky ? (
        <p className="text-white text-4xl font-bold">Bungalow</p>
      ) : (
        <p className="text-dark text-4xl font-bold">Bungalow</p>
      )}
    </>
  );
};

export default Logo;
