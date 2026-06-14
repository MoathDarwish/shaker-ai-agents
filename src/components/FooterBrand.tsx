interface FooterBrandProps {
  footerUrl: string;
  heightClass?: string;
  textClipClass?: string;
  logoHeightClass?: string;
}

export default function FooterBrand({
  footerUrl,
  heightClass = "h-6",
  textClipClass = "w-[142px]",
  logoHeightClass = "h-6"
}: FooterBrandProps) {
  return (
    <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <div className={`${heightClass} ${textClipClass} shrink-0 overflow-hidden`}>
        <img
          src="/made-by-hamsa.svg"
          alt="Made With Love"
          className={`${heightClass} w-[220px] max-w-none`}
          draggable={false}
        />
      </div>
      <a
        href={footerUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="transition-opacity hover:opacity-80"
      >
        <img src="/cgc-logo.png" alt="CGC Logo" className={`${logoHeightClass} w-auto`} />
      </a>
    </div>
  );
}
