// Supabase client configuration (ready to activate when env vars are set)
export const SUPABASE_CONFIG = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
  isConfigured: Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ),
  storageBucket: "recordings",
};

/**
 * Helper to upload a recorded audio Blob to Supabase Storage when configured.
 * Falls back cleanly to a local Object URL for zero-config demo mode.
 */
export async function saveRecordingBlob(blob: Blob, exerciseId: string): Promise<{
  localUrl: string;
  remotePath: string | null;
}> {
  const localUrl = URL.createObjectURL(blob);
  if (!SUPABASE_CONFIG.isConfigured) {
    return { localUrl, remotePath: null };
  }

  const fileName = `${exerciseId}-${Date.now()}.webm`;
  try {
    const res = await fetch(
      `${SUPABASE_CONFIG.url}/storage/v1/object/${SUPABASE_CONFIG.storageBucket}/${fileName}`,
      {
        method: "POST",
        headers: {
          apikey: SUPABASE_CONFIG.anonKey,
          Authorization: `Bearer ${SUPABASE_CONFIG.anonKey}`,
          "Content-Type": blob.type || "audio/webm",
        },
        body: blob,
      }
    );
    if (res.ok) {
      return { localUrl, remotePath: fileName };
    }
  } catch {
    // Graceful fallback to local playback URL
  }
  return { localUrl, remotePath: null };
}
