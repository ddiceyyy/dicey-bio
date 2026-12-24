// Monochrome brand mark rendered via CSS mask, with a white glow.
export const BrandIcon = ({ src, size = 22, glow = true, className = "" }) => (
  <span className={`inline-flex ${glow ? "brand-glow" : ""} ${className}`}>
    <span
      className="block bg-white"
      style={{
        width: size,
        height: size,
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  </span>
);
