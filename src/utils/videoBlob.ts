export function dataUriToBlobUrl(src: string): {
  url: string;
  isBlob: boolean;
} {
  if (!src.startsWith('data:')) {
    return { url: src, isBlob: false };
  }

  try {
    const commaIdx = src.indexOf(',');
    if (commaIdx === -1) {
      return { url: src, isBlob: false };
    }

    const header = src.slice(0, commaIdx);
    const base64 = src.slice(commaIdx + 1);
    const mimeMatch = header.match(/data:([^;]+);base64/i);
    const mimeType = mimeMatch ? mimeMatch[1] : 'video/mp4';

    const binary = window.atob(base64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    const blob = new Blob([bytes], { type: mimeType });
    const blobUrl = URL.createObjectURL(blob);
    return { url: blobUrl, isBlob: true };
  } catch {
    return { url: src, isBlob: false };
  }
}
