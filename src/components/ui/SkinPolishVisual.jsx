import { imagePath } from "../../utils/sitePaths.js";

export default function SkinPolishVisual({
  alt = "Heaven Silk Skin Polish product set",
  className = "",
  height = "4113",
  loading = "lazy",
  src = imagePath("skin-polish-set.jpg"),
  width = "4113",
}) {
  return (
    <img
      alt={alt}
      className={className}
      height={height}
      loading={loading}
      src={src}
      width={width}
    />
  );
}
