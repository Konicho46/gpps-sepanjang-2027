import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_CMS_CONTENT } from "../data/cmsDefaults";
import { normalizeEventCategory } from "../data/events";
import { GIVING_ACCOUNTS } from "../data/givingData";
import { getSupabaseClient, isSupabaseConfigured } from "../lib/supabase";

const CmsContext = createContext(null);

function normalizeSectionData(section, data) {
  if (section === "events" && Array.isArray(data)) {
    return data.map((event) => ({
      ...event,
      category: normalizeEventCategory(event.category),
    }));
  }
  if (section === "church-life" && Array.isArray(data?.serviceTimes)) {
    return {
      ...data,
      serviceTimes: data.serviceTimes.map((service) => ({
        ...service,
        image: service.image || "",
      })),
    };
  }
  if (section === "giving" && Array.isArray(data?.accounts)) {
    return {
      ...data,
      accounts: data.accounts.map((account) => ({
        ...account,
        logo:
          account.logo ??
          GIVING_ACCOUNTS.find((defaultAccount) => defaultAccount.id === account.id)
            ?.logo ??
          "",
      })),
    };
  }
  return data;
}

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
                ? {
                    ...next,
                    [row.section]: normalizeSectionData(row.section, row.data),
                  }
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

    const normalizedData = normalizeSectionData(section, data);
    const { error } = await supabase
      .from("cms_content")
      .upsert(
        { section, data: normalizedData, updated_at: new Date().toISOString() },
        { onConflict: "section" }
      );

    if (error) throw error;
    setContent((current) => ({ ...current, [section]: normalizedData }));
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
