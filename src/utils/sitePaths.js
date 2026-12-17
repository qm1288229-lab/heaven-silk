export function sitePath(path = "") {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}

export function imagePath(path) {
  return sitePath(`images/${path.replace(/^\/+/, "").replace(/^images\//, "")}`);
}
