const DEFAULT_MAX_JSON_BYTES = 10_000;

export function isJsonPayloadTooLarge(
  request: Request,
  maxBytes = DEFAULT_MAX_JSON_BYTES,
) {
  const contentLength = request.headers.get("content-length");

  if (!contentLength) {
    return false;
  }

  const size = Number(contentLength);

  return Number.isFinite(size) && size > maxBytes;
}
