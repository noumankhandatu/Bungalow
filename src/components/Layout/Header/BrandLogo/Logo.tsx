import Image from "next/image";

const Logo: React.FC<{ isHomepage: boolean; sticky: boolean }> = ({
  isHomepage,
  sticky,
}) => {
  console.log(isHomepage);
  console.log(sticky);
  return (
    <>
      <Image
        src={isHomepage && sticky ? "/svg/logo.svg" : "/svg/logo-white.svg"}
        alt="Villa Carmen"
        width={150}
        height={68}
        unoptimized={true}
        className={`dark:hidden`}
      />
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
    </>
  );
};

export default Logo;
