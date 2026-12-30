import { useEffect, useState } from "react";
import { ChevronDown, LogOut, Save } from "lucide-react";
import CmsDataEditor from "../admin/CmsDataEditor";
import { CMS_NAVIGATION, DEFAULT_CMS_CONTENT } from "../../data/cmsDefaults";
import { useCms } from "../../context/CmsContext";
import {
  getSupabaseClient,
  isSupabaseConfigured,
} from "../../lib/supabase";
import { normalizeEventCategory } from "../../data/events";

const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000;
const CMS_VIEWS = CMS_NAVIGATION.flatMap((group) => group.items);
const INITIAL_CMS_VIEW = CMS_VIEWS[0];
const RANDOM_BACKGROUNDS = {
  bg: [
    "from-[#2c4a6e] via-[#1c334d] to-[#111f30]",
    "from-[#6e5128] via-[#4a361a] to-[#1c160d]",
    "from-[#4e2a31] via-[#341c21] to-[#161015]",
    "from-[#355573] via-[#22394f] to-[#111d29]",
    "from-[#1e3d63] via-[#162d49] to-[#0b1829]",
  ],
  accent: [
    "from-slateBlue-700 to-navy-900",
    "from-[#7a2c32] to-navy-950",
    "from-[#9b7224] to-[#4f3911]",
    "from-[#2d4c73] to-[#14253a]",
  ],
};

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function getValueAtPath(value, path) {
  return path.reduce((current, key) => current?.[key], value);
}

function setValueAtPath(value, path, nextValue) {
  if (path.length === 0) return nextValue;
  const [key, ...remainingPath] = path;
  return {
    ...value,
    [key]: setValueAtPath(value[key], remainingPath, nextValue),
  };
}

function fillMissingBackgrounds(value) {
  if (Array.isArray(value)) return value.map(fillMissingBackgrounds);
  if (!value || typeof value !== "object") return value;

  return Object.fromEntries(
    Object.entries(value).map(([key, fieldValue]) => {
      if (
        (key === "bg" || key === "accent") &&
        (typeof fieldValue !== "string" || !fieldValue.trim())
      ) {
        const choices = RANDOM_BACKGROUNDS[key];
        return [key, choices[Math.floor(Math.random() * choices.length)]];
      }
      return [key, fillMissingBackgrounds(fieldValue)];
    })
  );
}

function validateSection(section, data) {
  if (section === "site") {
    const whatsappPhone =
      typeof data.whatsappPhone === "string" ? data.whatsappPhone.trim() : "";
    const digitCount = whatsappPhone.replace(/\D/g, "").length;
    if (whatsappPhone && (digitCount < 8 || digitCount > 15)) {
      return "Nomor WhatsApp harus berisi 8–15 digit.";
    }
  }
  if (section === "connect") {
    if (!Array.isArray(data.requests) || data.requests.length === 0) {
      return "Tambahkan minimal satu pilihan langkah selanjutnya.";
    }
    if (
      data.requests.some(
        (request) =>
          !request ||
          typeof request.title !== "string" ||
          !request.title.trim() ||
          typeof request.detail !== "string" ||
          !request.detail.trim() ||
          typeof request.image !== "string" ||
          !request.image.trim()
      )
    ) {
      return "Setiap pilihan harus memiliki judul, detail popup, dan foto.";
    }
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
  const [activeViewId, setActiveViewId] = useState(INITIAL_CMS_VIEW.id);
  const [expandedGroups, setExpandedGroups] = useState(
    () => new Set([CMS_NAVIGATION[0].id])
  );
  const [draft, setDraft] = useState(() =>
    cloneData(DEFAULT_CMS_CONTENT[INITIAL_CMS_VIEW.section])
  );
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [sessionExpired, setSessionExpired] = useState(false);
  const activeView =
    CMS_VIEWS.find((view) => view.id === activeViewId) || INITIAL_CMS_VIEW;
  const activeSection = activeView.section;
  const activeSectionLabel = activeView.label;
  const activeValue = getValueAtPath(draft, activeView.path);
  const activeGroup = CMS_NAVIGATION.find((group) =>
    group.items.some((item) => item.id === activeView.id)
  );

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
    if (!supabaseClient || !session || !isAdmin) return undefined;

    let timeoutId;
    const signOutForInactivity = async () => {
      try {
        const { error: signOutError } = await supabaseClient.auth.signOut();
        if (signOutError) {
          setError(`Sesi tidak dapat diakhiri otomatis: ${signOutError.message}`);
          return;
        }
        setSessionExpired(true);
      } catch (signOutError) {
        setError(`Sesi tidak dapat diakhiri otomatis: ${signOutError.message}`);
        return;
      }
    };
    const resetTimeout = () => {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(signOutForInactivity, INACTIVITY_TIMEOUT_MS);
    };
    const activityEvents = ["click", "keydown", "mousemove", "scroll", "touchstart"];

    activityEvents.forEach((eventName) =>
      window.addEventListener(eventName, resetTimeout, { passive: true })
    );
    resetTimeout();

    return () => {
      window.clearTimeout(timeoutId);
      activityEvents.forEach((eventName) =>
        window.removeEventListener(eventName, resetTimeout)
      );
    };
  }, [isAdmin, session, supabaseClient]);

  useEffect(() => {
    if (!dirty) setDraft(cloneData(content[activeSection]));
  }, [activeSection, content, dirty]);

  const handleLogin = async (event) => {
    event.preventDefault();
    if (!supabaseClient) return;
    setError("");
    setSessionExpired(false);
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
      const dataToSave = fillMissingBackgrounds(draft);
      if (activeSection === "events") {
        dataToSave.forEach((event) => {
          event.category = normalizeEventCategory(event.category);
        });
      }
      await saveSection(activeSection, dataToSave);
      setDirty(false);
      setNotice("Perubahan berhasil disimpan dan diterbitkan.");
    } catch (saveError) {
      setError(`Gagal menyimpan: ${saveError.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleSelectView = (view) => {
    if (view.id === activeView.id) return;
    if (dirty && !window.confirm("Perubahan belum disimpan. Buang perubahan tersebut?")) {
      return;
    }
    setActiveViewId(view.id);
    setDraft(cloneData(content[view.section]));
    setDirty(false);
    setError("");
    setNotice("");
  };

  const toggleGroup = (groupId) => {
    setExpandedGroups((current) => {
      const next = new Set(current);
      if (next.has(groupId)) next.delete(groupId);
      else next.add(groupId);
      return next;
    });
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
            {sessionExpired && (
              <p role="status" className="mt-3 text-sm text-gold-700">
                Sesi admin berakhir karena tidak ada aktivitas. Silakan masuk kembali.
              </p>
            )}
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
            <p className="mt-1 text-sm text-slate-500">
              Sesi admin akan keluar otomatis setelah 30 menit tanpa aktivitas.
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
            aria-label="Navigasi konten CMS"
            className="space-y-2"
          >
            {CMS_NAVIGATION.map((group) => {
              const isExpanded = expandedGroups.has(group.id);
              const hasActiveView = group.items.some(
                (item) => item.id === activeView.id
              );

              return (
                <div
                  key={group.id}
                  className="overflow-hidden rounded-2xl border border-navy-950/10 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    aria-expanded={isExpanded}
                    className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-bold transition ${
                      hasActiveView
                        ? "text-navy-950"
                        : "text-slate-700 hover:bg-[#f7f6f2]"
                    }`}
                  >
                    {group.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isExpanded && (
                    <div className="space-y-1 border-t border-navy-950/10 p-2">
                      {group.items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectView(item)}
                          aria-current={
                            activeView.id === item.id ? "page" : undefined
                          }
                          className={`w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${
                            activeView.id === item.id
                              ? "bg-navy-900 text-white"
                              : "text-slate-600 hover:bg-[#f7f6f2] hover:text-navy-950"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <section className="min-w-0 rounded-3xl border border-navy-950/10 bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-navy-950/10 pb-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-gold-700">
                  {activeGroup?.label}
                </p>
                <h2 className="text-2xl font-extrabold">{activeSectionLabel}</h2>
                <p className="mt-1 text-sm text-slate-500">
                  {activeView.description ||
                    "Perubahan hanya diterapkan ke situs setelah disimpan."}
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
              key={activeView.id}
              section={activeSection}
              value={activeValue}
              fieldKey={
                activeView.path[activeView.path.length - 1] || ""
              }
              label={activeView.label}
              onChange={(nextDraft) => {
                setDraft((current) =>
                  setValueAtPath(current, activeView.path, nextDraft)
                );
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
