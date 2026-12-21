import { useEffect, useState } from "react";
import { LogOut, Save } from "lucide-react";
import CmsDataEditor from "../CmsDataEditor";
import { CMS_SECTIONS, DEFAULT_CMS_CONTENT } from "../../data/cmsDefaults";
import { useCms } from "../../context/CmsContext";
import {
  getSupabaseClient,
  isSupabaseConfigured,
} from "../../lib/supabase";

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function validateSection(section, data) {
  if (section === "home" && data.missionCards.length > 5) {
    return "Beranda mendukung maksimal lima kartu floating.";
  }
  if (section !== "gallery") return "";
  if (!Array.isArray(data)) return "Data galeri harus berupa daftar album.";

  for (const album of data) {
    if (!Array.isArray(album.images)) {
      return `Album "${album.title || "tanpa judul"}" harus memiliki daftar foto.`;
    }
    if (album.images.length > 10) {
      return `Album "${album.title || "tanpa judul"}" melebihi batas 10 foto.`;
    }
    if (album.images.some((image) => !image.toLowerCase().endsWith(".webp"))) {
      return `Semua foto di album "${album.title || "tanpa judul"}" harus berformat WebP.`;
    }
  }
  return "";
}

export default function AdminPage() {
  const { content, loadError, saveSection } = useCms();
  const [supabaseClient, setSupabaseClient] = useState(null);
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [activeSection, setActiveSection] = useState(CMS_SECTIONS[0].id);
  const [draft, setDraft] = useState(() =>
    cloneData(DEFAULT_CMS_CONTENT[CMS_SECTIONS[0].id])
  );
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setAuthLoading(false);
      return undefined;
    }

    let active = true;
    let subscription;
    getSupabaseClient()
      .then((client) => {
        if (!active || !client) return;
        setSupabaseClient(client);
        const authSubscription = client.auth.onAuthStateChange(
          (_event, nextSession) => {
            setSession(nextSession);
            setError("");
          }
        );
        subscription = authSubscription.data.subscription;
        return client.auth.getSession();
      })
      .then((result) => {
        if (!active || !result) return;
        if (result.error) setError(result.error.message);
        setSession(result.data.session);
        setAuthLoading(false);
      })
      .catch((clientError) => {
        if (!active) return;
        setError(`Gagal menghubungkan Supabase: ${clientError.message}`);
        setAuthLoading(false);
      });

    return () => {
      active = false;
      subscription?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!supabaseClient || !session) {
      setIsAdmin(null);
      return undefined;
    }

    let active = true;
    supabaseClient
      .from("cms_admins")
      .select("user_id")
      .eq("user_id", session.user.id)
      .maybeSingle()
      .then(({ data, error: adminError }) => {
        if (!active) return;
        if (adminError) {
          setError(`Tidak dapat memeriksa akses admin: ${adminError.message}`);
          setIsAdmin(false);
          return;
        }
        setIsAdmin(Boolean(data));
      });

    return () => {
      active = false;
    };
  }, [session, supabaseClient]);

  useEffect(() => {
    if (!dirty) setDraft(cloneData(content[activeSection]));
  }, [activeSection, content, dirty]);

  const handleLogin = async (event) => {
    event.preventDefault();
    if (!supabaseClient) return;
    setError("");
    setAuthLoading(true);
    const { error: loginError } = await supabaseClient.auth.signInWithPassword({
      email,
      password,
    });
    setAuthLoading(false);
    if (loginError) setError(`Gagal masuk: ${loginError.message}`);
  };

  const handleSave = async () => {
    const validationError = validateSection(activeSection, draft);
    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);
    setError("");
    setNotice("");
    try {
      await saveSection(activeSection, draft);
      setDirty(false);
      setNotice("Perubahan berhasil disimpan dan diterbitkan.");
    } catch (saveError) {
      setError(`Gagal menyimpan: ${saveError.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleSelectSection = (section) => {
    if (section === activeSection) return;
    if (dirty && !window.confirm("Perubahan belum disimpan. Buang perubahan tersebut?")) {
      return;
    }
    setActiveSection(section);
    setDirty(false);
    setError("");
    setNotice("");
  };

  const handleSignOut = async () => {
    if (!supabaseClient) return;
    const { error: signOutError } = await supabaseClient.auth.signOut();
    if (signOutError) setError(`Gagal keluar: ${signOutError.message}`);
  };

  if (!isSupabaseConfigured) {
    return (
      <main className="min-h-[70vh] bg-[#f7f6f2] px-5 py-16 text-navy-950 sm:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-navy-950/10 bg-white p-7 shadow-sm sm:p-10">
          <h1 className="text-3xl font-extrabold">CMS GPPS Sepanjang</h1>
          <p className="mt-3 text-slate-600">
            Hubungkan proyek Supabase untuk mengaktifkan CMS. Salin{" "}
            <code>.env.example</code> menjadi <code>.env.local</code>, lalu isi
            URL proyek dan anon key Supabase.
          </p>
          <p className="mt-4 text-sm text-slate-500">
            Jalankan SQL pada <code>supabase/schema.sql</code> di SQL Editor
            Supabase, lalu mulai ulang server pengembangan.
          </p>
        </div>
      </main>
    );
  }

  if (authLoading) {
    return (
      <main className="min-h-[70vh] bg-[#f7f6f2] px-5 py-16 text-center text-slate-600">
        Memeriksa sesi CMS...
      </main>
    );
  }

  if (!session) {
    return (
      <main className="min-h-[70vh] bg-[#f7f6f2] px-5 py-16 text-navy-950 sm:px-8">
        <form
          onSubmit={handleLogin}
          className="mx-auto max-w-lg space-y-5 rounded-3xl border border-navy-950/10 bg-white p-7 shadow-sm sm:p-10"
        >
          <div>
            <h1 className="text-3xl font-extrabold">Masuk ke CMS</h1>
            <p className="mt-2 text-slate-600">
              Gunakan akun admin Supabase yang telah diundang.
            </p>
          </div>
          <label className="block space-y-1.5">
            <span className="text-sm font-bold">Email</span>
            <input
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-xl border border-navy-950/15 px-4 py-3 outline-none focus:border-slateBlue-500"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-sm font-bold">Kata sandi</span>
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-xl border border-navy-950/15 px-4 py-3 outline-none focus:border-slateBlue-500"
            />
          </label>
          {error && <p role="alert" className="text-sm text-crimson-700">{error}</p>}
          <button
            type="submit"
            disabled={authLoading}
            className="w-full rounded-full bg-navy-900 px-6 py-3 font-bold text-white transition hover:bg-navy-800 disabled:opacity-60"
          >
            Masuk
          </button>
        </form>
      </main>
    );
  }

  if (isAdmin === null) {
    return (
      <main className="min-h-[70vh] bg-[#f7f6f2] px-5 py-16 text-center text-slate-600">
        Memeriksa izin admin...
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="min-h-[70vh] bg-[#f7f6f2] px-5 py-16 text-navy-950 sm:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-navy-950/10 bg-white p-7 shadow-sm sm:p-10">
          <h1 className="text-3xl font-extrabold">Akses admin belum diberikan</h1>
          <p className="mt-3 text-slate-600">
            Akun Anda sudah masuk, tetapi belum terdaftar sebagai admin CMS.
            Ikuti instruksi penambahan admin di <code>supabase/schema.sql</code>.
          </p>
          {error && <p role="alert" className="mt-4 text-sm text-crimson-700">{error}</p>}
          <button
            type="button"
            onClick={handleSignOut}
            className="mt-6 rounded-full border border-navy-950/15 px-5 py-2.5 font-bold"
          >
            Keluar
          </button>
        </div>
      </main>
    );
  }

  const activeSectionLabel =
    CMS_SECTIONS.find((section) => section.id === activeSection)?.label || "";

  return (
    <main className="min-h-[70vh] bg-[#f7f6f2] px-5 py-12 text-navy-950 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold-700">
              Panel Administrator
            </p>
            <h1 className="mt-2 text-4xl font-extrabold">CMS GPPS Sepanjang</h1>
            <p className="mt-2 text-slate-600">
              Konten yang disimpan akan langsung digunakan oleh situs publik.
            </p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-navy-950/15 bg-white px-5 py-2.5 font-bold transition hover:bg-[#efede6]"
          >
            <LogOut className="h-4 w-4" />
            Keluar
          </button>
        </header>

        {loadError && (
          <p role="alert" className="rounded-xl border border-crimson-300 bg-crimson-50 p-4 text-crimson-800">
            {loadError}
          </p>
        )}
        {error && (
          <p role="alert" className="rounded-xl border border-crimson-300 bg-crimson-50 p-4 text-crimson-800">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-800">
            {notice}
          </p>
        )}

        <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
          <nav
            aria-label="Bagian konten CMS"
            className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible"
          >
            {CMS_SECTIONS.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => handleSelectSection(section.id)}
                aria-current={activeSection === section.id ? "page" : undefined}
                className={`shrink-0 rounded-full px-4 py-2.5 text-left font-bold transition lg:rounded-xl ${
                  activeSection === section.id
                    ? "bg-navy-900 text-white"
                    : "bg-white text-slate-700 hover:bg-[#efede6]"
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>

          <section className="min-w-0 rounded-3xl border border-navy-950/10 bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-navy-950/10 pb-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-extrabold">{activeSectionLabel}</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Perubahan hanya diterapkan ke situs setelah disimpan.
                </p>
              </div>
              <button
                type="button"
                onClick={handleSave}
                disabled={!dirty || saving}
                className="inline-flex w-fit items-center gap-2 rounded-full bg-navy-900 px-5 py-3 font-bold text-white transition hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                {saving ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
            </div>

            <CmsDataEditor
              section={activeSection}
              value={draft}
              onChange={(nextDraft) => {
                setDraft(nextDraft);
                setDirty(true);
                setNotice("");
                setError("");
              }}
            />
          </section>
        </div>
      </div>
    </main>
  );
}
