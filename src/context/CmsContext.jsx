import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_CMS_CONTENT } from "../data/cmsDefaults";
import { getSupabaseClient, isSupabaseConfigured } from "../lib/supabase";

const CmsContext = createContext(null);

export function CmsProvider({ children }) {
  const [content, setContent] = useState(DEFAULT_CMS_CONTENT);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    if (!isSupabaseConfigured) return undefined;

    let active = true;
    getSupabaseClient()
      .then((client) => {
        if (!active || !client) return null;
        return client.from("cms_content").select("section, data");
      })
      .then((result) => {
        if (!active || !result) return;
        if (result.error) {
          setLoadError(`Konten CMS tidak dapat dimuat: ${result.error.message}`);
          return;
        }

        setContent((current) =>
          result.data.reduce(
            (next, row) =>
              Object.prototype.hasOwnProperty.call(current, row.section)
                ? { ...next, [row.section]: row.data }
                : next,
            current
          )
        );
        setLoadError("");
      })
      .catch((error) => {
        if (active) {
          setLoadError(`Konten CMS tidak dapat dimuat: ${error.message}`);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const saveSection = async (section, data) => {
    const supabase = await getSupabaseClient();
    if (!supabase) {
      throw new Error("CMS belum dikonfigurasi. Isi variabel Supabase terlebih dahulu.");
    }

    const { error } = await supabase
      .from("cms_content")
      .upsert(
        { section, data, updated_at: new Date().toISOString() },
        { onConflict: "section" }
      );

    if (error) throw error;
    setContent((current) => ({ ...current, [section]: data }));
    setLoadError("");
  };

  const value = useMemo(
    () => ({ content, loadError, saveSection }),
    [content, loadError]
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms() {
  const context = useContext(CmsContext);
  if (!context) throw new Error("useCms harus digunakan di dalam CmsProvider.");
  return context;
}

export function useCmsData(section) {
  return useCms().content[section];
}
