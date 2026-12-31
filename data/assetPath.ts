const prefix =
  process.env.NODE_ENV === "production" ? "/shannoneileennails" : "";

export function assetPath(path: string) {
  return `${prefix}${path.startsWith("/") ? path : `/${path}`}`;
}
