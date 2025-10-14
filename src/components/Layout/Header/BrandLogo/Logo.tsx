import Image from "next/image";

const Logo: React.FC<{
  isHomepage: boolean;
  sticky: boolean;
  IsPropertyPage: boolean;
}> = ({ isHomepage, sticky, IsPropertyPage }) => {
  return (
    <>
      {IsPropertyPage ? (
        <Image
          src="/svg/logo.svg"
          alt="Villa Carmen"
          width={150}
          height={68}
          unoptimized={true}
          className={`dark:hidden`}
        />
      ) : (
        <Image
          src={isHomepage && sticky ? "/svg/logo.svg" : "/svg/logo-white.svg"}
          alt="Villa Carmen"
          width={150}
          height={68}
          unoptimized={true}
          className={`dark:hidden`}
        />
      )}
      {IsPropertyPage ? (
        <Image
          src={"/svg/logo-white.svg"}
          alt="Villa Carmen"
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
          alt="Villa Carmen"
          width={150}
          height={68}
          unoptimized={true}
          className={`dark:block hidden`}
        />
      )}
    </>
  );
};

export default Logo;
