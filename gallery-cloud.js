import { isSupabaseConfigured, STORAGE_BUCKET, SUPABASE_ANON_KEY, SUPABASE_URL } from "./supabase-config.js";

if (isSupabaseConfigured) {
    try {
        const { createClient } = await import("https://esm.sh/@supabase/supabase-js@2");
        const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        const photos = [];
        let galleryIsManaged = false;
        for (let offset = 0; ; offset += 100) {
            const { data, error } = await supabase.storage.from(STORAGE_BUCKET).list("", {
                limit: 100,
                offset,
                sortBy: { column: "created_at", order: "desc" }
            });
            if (error) throw error;
            for (const file of data || []) {
                if (file.name === "__gallery_managed__.txt") galleryIsManaged = true;
                else if (file.id && file.metadata?.mimetype?.startsWith("image/")) photos.push(file);
            }
            if (!data || data.length < 100) break;
        }
        const localByName = new Map(window.getLocalGalleryItems().map(item => [
            item.image.split("/").pop(),
            item
        ]));
        const uploaded = photos.map(file => {
            const { data: publicUrl } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(file.name);
            const localItem = localByName.get(file.name);
            return {
                ...localItem,
                storageName: file.name,
                titleEn: localItem?.titleEn || file.name,
                titleTa: localItem?.titleTa || file.name,
                category: localItem?.category || "Community Photos",
                image: publicUrl.publicUrl,
                descEn: localItem?.descEn || "Photo shared by Yaminini Panpattu Maiyam.",
                descTa: localItem?.descTa || "யாமினி பண்பாட்டு மையம் பகிர்ந்த புகைப்படம்."
            };
        });
        if (galleryIsManaged) window.replaceGalleryWithCloudPhotos(uploaded);
        else {
            const localNames = new Set(localByName.keys());
            window.addCloudGalleryPhotos(uploaded.filter(photo => !localNames.has(photo.storageName)));
        }
    } catch (error) {
        console.error("Unable to load admin-uploaded photos:", error);
        const status = document.getElementById("gallery-status");
        if (status) {
            status.textContent = document.documentElement.lang === "ta"
                ? "புதிய புகைப்படங்களை இப்போது ஏற்ற முடியவில்லை."
                : "Newly uploaded photos could not be loaded right now.";
        }
    }
}
