import { imagePath } from "../../utils/sitePaths.js";

export default function BrandLogo({ className = "" }) {
  return (
    <img
      alt="Heaven Silk — Healthy skin, Beautiful you"
      className={`h-[54px] w-[194px] object-cover object-center sm:h-[60px] sm:w-[216px] ${className}`}
      height="1080"
      src={imagePath("heaven-silk-logo-transparent.png")}
      width="1080"
    />
  );
}
