import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_CMS_CONTENT } from "../data/cmsDefaults";
import { normalizeEventCategory } from "../data/events";
import { GIVING_ACCOUNTS } from "../data/givingData";
import { CHURCH_INFO } from "../data/siteData";
import { getSupabaseClient, isSupabaseConfigured } from "../lib/supabase";

const CmsContext = createContext(null);

function normalizeSectionData(section, data) {
  if (
    section === "home" &&
    data &&
    typeof data === "object" &&
    !Array.isArray(data)
  ) {
    const savedData = Object.fromEntries(
      Object.entries(data).filter(([key]) => key !== "missionCards")
    );
    return {
      ...DEFAULT_CMS_CONTENT.home,
      ...savedData,
      missionText:
        typeof savedData.missionText === "string"
          ? savedData.missionText
          : DEFAULT_CMS_CONTENT.home.missionText,
      missionVideo:
        typeof savedData.missionVideo === "string"
          ? savedData.missionVideo
          : DEFAULT_CMS_CONTENT.home.missionVideo,
      heroImages: Array.isArray(savedData.heroImages)
        ? savedData.heroImages.filter(
            (image) => typeof image === "string" && image.trim()
          )
        : [],
    };
  }

  if (section === "connect" && data && typeof data === "object") {
    const defaults = DEFAULT_CMS_CONTENT.connect;
    const defaultRequests = new Map(
      defaults.requests.map((request) => [request.id, request])
    );
    const requests = Array.isArray(data.requests)
      ? data.requests.map((request, index) => {
          const savedRequest =
            request && typeof request === "object" ? request : {};
          const defaultRequest =
            defaultRequests.get(savedRequest.id) || defaults.requests[index];
          return {
            ...defaultRequest,
            ...savedRequest,
            id:
              savedRequest.id ||
              defaultRequest?.id ||
              `request-${index + 1}`,
          };
        })
      : defaults.requests;

    return { ...defaults, ...data, requests };
  }

  if (section === "site" && data && typeof data === "object") {
    return {
      ...DEFAULT_CMS_CONTENT.site,
      ...data,
      whatsappPhone:
        typeof data.whatsappPhone === "string"
          ? data.whatsappPhone
          : DEFAULT_CMS_CONTENT.site.whatsappPhone,
      social: {
        ...DEFAULT_CMS_CONTENT.site.social,
        ...(data.social || {}),
      },
    };
  }

  if (section === "servant" && data && typeof data === "object") {
    const defaults = DEFAULT_CMS_CONTENT.servant.categories;
    const defaultById = new Map(defaults.map((category) => [category.id, category]));
    const savedCategories = Array.isArray(data.categories) ? data.categories : [];
    const legacyGuides = Array.isArray(data.guides)
      ? data.guides
      : [];
    const isLegacy =
      Array.isArray(data.guides) ||
      savedCategories.some((category) => category.id === "pastor");

    const mergeCategory = (category, defaultCategory, guide) => {
      const { members, ...savedFields } = category || {};
      const legacyTeamImage = Array.isArray(members)
        ? members.find((member) => typeof member.image === "string" && member.image)
            ?.image
        : "";
      return {
        ...defaultCategory,
        ...savedFields,
        teamImage:
          savedFields.teamImage ||
          legacyTeamImage ||
          defaultCategory?.teamImage ||
          "",
        description:
          typeof savedFields.description === "string"
            ? savedFields.description
            : defaultCategory?.description || "",
        requirements: Array.isArray(savedFields.requirements)
          ? savedFields.requirements
          : guide?.requirements || defaultCategory?.requirements || [],
        toDo: Array.isArray(savedFields.toDo)
          ? savedFields.toDo
          : guide?.toDo || defaultCategory?.toDo || [],
      };
    };

    let categories;
    if (isLegacy) {
      const savedById = new Map(
        savedCategories
          .filter((category) => category.id !== "pastor")
          .map((category) => [category.id, category])
      );
      categories = defaults.map((defaultCategory) => {
        const savedCategory = savedById.get(defaultCategory.id);
        const guide = legacyGuides.find(
          (item) => item.id === defaultCategory.id
        );
        const merged = mergeCategory(
          savedCategory,
          defaultCategory,
          guide
        );
        if (defaultCategory.id !== "ants-crew") return merged;
        return {
          ...merged,
          label: defaultCategory.label,
          title: defaultCategory.title,
          subtitle: defaultCategory.subtitle,
        };
      });
      categories.push(
        ...savedCategories
          .filter(
            (category) =>
              category.id !== "pastor" && !defaultById.has(category.id)
          )
          .map((category) => mergeCategory(category, null, null))
      );
    } else {
      categories = savedCategories.map((category) =>
        mergeCategory(category, defaultById.get(category.id), null)
      );
    }

    const { guides, ...sectionData } = data;
    return { ...sectionData, categories };
  }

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
        location: service.location || CHURCH_INFO.address,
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
