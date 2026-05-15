export function withBase(path: string) {
  if (!path || /^(?:[a-z][a-z\d+\-.]*:|\/\/|#)/i.test(path)) {
    return path;
  }

  const base = import.meta.env.BASE_URL.endsWith("/")
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;

  return `${base}${path.replace(/^\/+/, "")}`;
}
