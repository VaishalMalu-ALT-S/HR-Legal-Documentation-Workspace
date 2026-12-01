import { supabase, isSupabaseConfigured } from './supabaseClient';

/**
 * Supabase Storage helper for the `documents` bucket.
 * Gracefully falls back to inline data URLs if offline, in test mode, or if storage is unavailable.
 */
export class SupabaseStorageService {
  private static readonly BUCKET = 'documents';

  private static isTestRuntime(): boolean {
    return (
      typeof window === 'undefined' ||
      (typeof process !== 'undefined' &&
        (process.env?.NODE_ENV === 'test' || Boolean((process as any).env?.NODE_TEST_CONTEXT)))
    );
  }

  private static dataUrlToBlob(dataUrl: string): { blob: Blob; ext: string; mime: string } | null {
    const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) return null;
    const mime = match[1];
    const b64 = match[2];
    const ext = mime.includes('png') ? 'png' : mime.includes('webp') ? 'webp' : 'jpg';
    const byteChars = atob(b64);
    const byteNumbers = new Array(byteChars.length);
    for (let i = 0; i < byteChars.length; i++) {
      byteNumbers[i] = byteChars.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return { blob: new Blob([byteArray], { type: mime }), ext, mime };
  }

  /**
   * Uploads an array of page data URLs to Supabase Storage (`documents` bucket).
   * Returns public URLs for uploaded pages, falling back to the original dataUrl on failure.
   */
  static async uploadPages(docFolder: string, pageDataUrls: string[]): Promise<string[]> {
    if (!isSupabaseConfigured || this.isTestRuntime()) {
      return pageDataUrls;
    }

    const results: string[] = [];
    for (let i = 0; i < pageDataUrls.length; i++) {
      const item = pageDataUrls[i];
      if (!item.startsWith('data:image/')) {
        results.push(item);
        continue;
      }

      try {
        const parsed = this.dataUrlToBlob(item);
        if (!parsed) {
          results.push(item);
          continue;
        }
        const safeFolder = docFolder.replace(/[^a-zA-Z0-9_-]/g, '_');
        const path = `uploads/${safeFolder}/page-${i + 1}-${Date.now()}.${parsed.ext}`;
        const { error } = await supabase.storage
          .from(this.BUCKET)
          .upload(path, parsed.blob, { contentType: parsed.mime, upsert: true });

        if (error) {
          console.warn('[SupabaseStorage] Upload fallback to inline:', error.message);
          results.push(item);
          continue;
        }

        const { data: pub } = supabase.storage.from(this.BUCKET).getPublicUrl(path);
        results.push(pub?.publicUrl || item);
      } catch (err) {
        console.warn('[SupabaseStorage] Upload error, using inline fallback:', err);
        results.push(item);
      }
    }
    return results;
  }

  /**
   * Uploads an HTML draft snapshot to Supabase Storage (`documents` bucket)
   * and returns the public URL (or null if unavailable).
   */
  static async uploadDraftSnapshot(docId: string, html: string): Promise<string | null> {
    if (!isSupabaseConfigured || this.isTestRuntime() || !html) {
      return null;
    }
    try {
      const safeId = docId.replace(/[^a-zA-Z0-9_-]/g, '_');
      const path = `drafts/${safeId}/document.html`;
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const { error } = await supabase.storage
        .from(this.BUCKET)
        .upload(path, blob, { contentType: 'text/html', upsert: true });

      if (error) {
        console.warn('[SupabaseStorage] Draft snapshot upload skipped:', error.message);
        return null;
      }
      const { data: pub } = supabase.storage.from(this.BUCKET).getPublicUrl(path);
      return pub?.publicUrl || null;
    } catch {
      return null;
    }
  }
}
