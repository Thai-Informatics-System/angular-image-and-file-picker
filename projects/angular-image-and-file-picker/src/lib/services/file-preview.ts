/** How a file can be shown in the picker's preview dialogs, or null when it can only be downloaded. */
export type FilePreviewType = 'image' | 'pdf' | 'excel' | 'video';

const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png'];
const PDF_EXTENSIONS = ['pdf'];
const EXCEL_EXTENSIONS = ['xls', 'xlsx'];
const VIDEO_EXTENSIONS = ['mp4', 'm4v', 'mov', 'webm', 'ogv', 'ogg'];

/**
 * Lower-case extension of a URL or file name, ignoring any query string or hash,
 * so `https://cdn/x/Clip.MOV?X-Amz-Signature=...` gives `mov`.
 */
export function getFileExtension(value: string | null | undefined): string {
  if (!value) return '';
  const path = String(value).split(/[?#]/)[0];
  const name = path.substring(path.lastIndexOf('/') + 1);
  const dot = name.lastIndexOf('.');
  return dot > -1 ? name.substring(dot + 1).toLowerCase() : '';
}

function previewTypeForExtension(ext: string): FilePreviewType | null {
  if (IMAGE_EXTENSIONS.includes(ext)) return 'image';
  if (PDF_EXTENSIONS.includes(ext)) return 'pdf';
  if (EXCEL_EXTENSIONS.includes(ext)) return 'excel';
  if (VIDEO_EXTENSIONS.includes(ext)) return 'video';
  return null;
}

/**
 * The preview a file supports. Uses the URL's extension, then the file name's, and for a
 * `data:` URL (a file not uploaded yet) its MIME type. Null means the file can only be downloaded.
 */
export function getFilePreviewType(url: string | null | undefined, fileName?: string | null): FilePreviewType | null {
  if (url && url.startsWith('data:')) {
    const mime = url.substring(5, url.indexOf(';') > -1 ? url.indexOf(';') : url.indexOf(',')).toLowerCase();
    if (mime.startsWith('image/')) return ['image/jpeg', 'image/jpg', 'image/png'].includes(mime) ? 'image' : null;
    if (mime === 'application/pdf') return 'pdf';
    if (mime.startsWith('video/')) return 'video';
    return previewTypeForExtension(getFileExtension(fileName));
  }
  return previewTypeForExtension(getFileExtension(url)) ?? previewTypeForExtension(getFileExtension(fileName));
}
