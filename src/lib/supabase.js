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

async function optimizeCmsImage(file, section) {
  const image = await createImageBitmap(file);
  try {
    const maxDimension = Math.max(image.width, image.height);
    const maxAllowedDimension = section === "connect" ? 1200 : 1920;
    const maxAllowedSize = section === "connect" ? 500 * 1024 : 1024 * 1024;
    if (
      maxDimension <= maxAllowedDimension &&
      file.size <= maxAllowedSize
    ) {
      return file;
    }

    const scale = Math.min(1, maxAllowedDimension / maxDimension);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Foto tidak dapat diproses di browser ini.");
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/webp", section === "connect" ? 0.78 : 0.82)
    );
    if (!blob) throw new Error("Foto gagal dikompres.");

    const baseName = file.name.replace(/\.[^.]+$/, "");
    return new File([blob], `${baseName}.webp`, { type: "image/webp" });
  } finally {
    image.close();
  }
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
  const optimizedFile = await optimizeCmsImage(file, section);
  const safeOptimizedName = optimizedFile.name
    .normalize("NFKD")
    .replace(/[^\w.-]+/g, "-")
    .replace(/-+/g, "-");
  const path = `${section}/${crypto.randomUUID()}-${safeOptimizedName || safeName}`;
  const { error } = await supabase.storage
    .from("site-media")
    .upload(path, optimizedFile, { cacheControl: "3600", upsert: false });

  if (error) throw error;

  return supabase.storage.from("site-media").getPublicUrl(path).data.publicUrl;
}

export async function uploadCmsVideo(file, section) {
  const supabase = await getSupabaseClient();
  if (!supabase) {
    throw new Error("Konfigurasi Supabase belum tersedia.");
  }

  const extension = file.name.split(".").pop()?.toLowerCase();
  if (
    extension !== "webm" ||
    (file.type && file.type !== "video/webm")
  ) {
    throw new Error("Video latar harus berformat WebM.");
  }

  const safeName = file.name
    .normalize("NFKD")
    .replace(/[^\w.-]+/g, "-")
    .replace(/-+/g, "-");
  const path = `${section}/${crypto.randomUUID()}-${safeName}`;
  const { error } = await supabase.storage
    .from("site-media")
    .upload(path, file, {
      cacheControl: "3600",
      contentType: "video/webm",
      upsert: false,
    });

  if (error) throw error;

  return supabase.storage.from("site-media").getPublicUrl(path).data.publicUrl;
}
