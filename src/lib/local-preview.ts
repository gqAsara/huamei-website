// Both order and project submissions end at the commission handler.
export function isLocalPreview(hostname: string) {
  return process.env.NODE_ENV === "development" ||
    ["localhost", "127.0.0.1", "[::1]"].includes(hostname);
}
