import { imagePath, sitePath } from "../utils/sitePaths.js";

export const products = {
  activator: {
    href: sitePath("products/facial-blond-activator"),
    name: "Heaven Silk Facial Blond Activator",
    image: imagePath("skin-polish-activator.jpg"),
    imageAlt: "Heaven Silk Facial Blond Activator bottle",
    description:
      "Heaven Silk Facial Blond Activator (6% Volume 20) is designed to work with bleach powder for facial and body hair lightening. Its gentle-use formula helps achieve a brighter, more even-looking appearance. Suitable for face and body use according to package instructions.",
  },
  powder: {
    href: sitePath("products/dust-free-bleach-powder"),
    name: "Heaven Silk Dust-Free Bleach Powder",
    image: imagePath("skin-polish-powder.jpg"),
    imageAlt: "Heaven Silk Dust-Free Bleach Powder bottle",
    description:
      "Heaven Silk Dust-Free Bleach Powder is specially formulated for face and body polishing routines. Its dust-free formula helps lighten unwanted facial and body hair when mixed with the recommended activator. Easy to use and suitable for external application as directed.",
  },
};
