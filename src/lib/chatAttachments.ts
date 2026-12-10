/** Resolve stored chat paths and legacy same-service URLs without trusting external links. */
export function chatAttachmentPath(value: string, storageOrigin: string): string | null {
  let path = value;
  if (/^https?:\/\//i.test(value)) {
    try {
      const url = new URL(value);
      if (url.origin !== new URL(storageOrigin).origin) return null;
      const match = url.pathname.match(/^\/storage\/v1\/object\/(?:public|authenticated|sign)\/chat-attachments\/(.+)$/);
      if (!match) return null;
      path = decodeURIComponent(match[1]);
    } catch { return null; }
  }
  if (!path || path.startsWith('/') || /[?#\\]/.test(path) || path.split('/').some(part => !part || part === '.' || part === '..')) return null;
  return path;
}