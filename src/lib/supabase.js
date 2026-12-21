const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
let clientPromise;

export function getSupabaseClient() {
  if (!isSupabaseConfigured) return Promise.resolve(null);
  if (!clientPromise) {
    clientPromise = import("@supabase/supabase-js").then(({ createClient }) =>
      createClient(supabaseUrl, supabaseAnonKey)
    );
  }
  return clientPromise;
}

export async function uploadCmsImage(file, section) {
  const supabase = await getSupabaseClient();
  if (!supabase) {
    throw new Error("Konfigurasi Supabase belum tersedia.");
  }

  const extension = file.name.split(".").pop()?.toLowerCase();
  const allowedExtensions =
    section === "gallery" ? ["webp"] : ["webp", "jpg", "jpeg", "png"];

  if (!extension || !allowedExtensions.includes(extension)) {
    throw new Error(
      section === "gallery"
        ? "Foto galeri harus berformat WebP."
        : "Gunakan file WebP, JPG, JPEG, atau PNG."
    );
  }

  const safeName = file.name
    .normalize("NFKD")
    .replace(/[^\w.-]+/g, "-")
    .replace(/-+/g, "-");
  const path = `${section}/${crypto.randomUUID()}-${safeName}`;
  const { error } = await supabase.storage
    .from("site-media")
    .upload(path, file, { cacheControl: "3600", upsert: false });

  if (error) throw error;

  return supabase.storage.from("site-media").getPublicUrl(path).data.publicUrl;
}
