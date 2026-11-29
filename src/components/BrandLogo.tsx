const logoSrc = "https://res.cloudinary.com/dppiuypop/image/upload/v1757152646/uploads/c8zrmasykfalqcqhahwc.png";

type BrandLogoProps = {
  alt?: string;
  className?: string;
  inline?: boolean;
};

export const BrandLogo = ({
  alt = "SPARCX Solutions",
  className = "h-8",
  inline = false,
}: BrandLogoProps) => (
  <img
    src={logoSrc}
    alt={alt}
    className={`w-auto object-contain ${inline ? "inline-block align-[-0.15em]" : "block"} ${className}`}
  />
);

export const BrandText = ({
  children,
  logoClassName = "h-[1.05em]",
}: {
  children: string;
  logoClassName?: string;
}) => {
  const parts = children.split(/(SPARCX(?: Solutions)?|SparcX)/gi);

  return (
    <>
      {parts.map((part, index) =>
        /^(SPARCX(?: Solutions)?|SparcX)$/i.test(part) ? (
          <BrandLogo key={`${part}-${index}`} alt={part} className={logoClassName} inline />
        ) : (
          part
        ),
      )}
    </>
  );
};