import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Grid3X3, Search, Upload, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SiDiscord, SiReddit, SiX } from "react-icons/si";
import { toast } from "sonner";
import type { ExternalBlob, Image } from "./backend";
import { GalleryCard } from "./components/GalleryCard";
import { HudDecor } from "./components/HudDecor";
import { Lightbox } from "./components/Lightbox";
import { StarfieldCanvas } from "./components/StarfieldCanvas";
import { UploadModal } from "./components/UploadModal";
import { useAddImage, useDeleteImage, useGetImages } from "./hooks/useQueries";

const PAGE_SIZE = 6;
const SKELETON_IDS = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"];

const queryClient = new QueryClient();

function GalleryApp() {
  const [uploadOpen, setUploadOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<Image | null>(null);
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeNav, setActiveNav] = useState("Explore");

  const { data: images = [], isLoading } = useGetImages();
  const addImage = useAddImage();
  const deleteImage = useDeleteImage();

  const filtered = images.filter(
    (img) =>
      !search ||
      img.title.toLowerCase().includes(search.toLowerCase()) ||
      (img.uploader ?? "").toLowerCase().includes(search.toLowerCase()),
  );
  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleUpload = async (
    title: string,
    blob: ExternalBlob,
    uploader: string | null,
  ) => {
    await addImage.mutateAsync({ title, blob, uploader });
    toast.success("Image transmitted successfully!");
    setVisibleCount((p) => p + 1);
  };

  const handleDelete = (id: string) => {
    if (lightboxImage?.id === id) setLightboxImage(null);
    deleteImage.mutate(id, {
      onSuccess: () => toast.success("Image removed from network."),
      onError: () => toast.error("Failed to remove image."),
    });
  };

  const navLinks = ["Home", "Explore", "Categories", "Community", "Upload"];

  return (
    <div
      className="relative min-h-screen"
      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
    >
      <StarfieldCanvas />
      <HudDecor />

      <div className="relative" style={{ zIndex: 2 }}>
        {/* Header */}
        <header
          className="sticky top-0 w-full"
          style={{
            background: "oklch(0.09 0.02 240 / 90%)",
            borderBottom: "1px solid oklch(0.85 0.15 198 / 25%)",
            backdropFilter: "blur(12px)",
            zIndex: 40,
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <div
                className="w-8 h-8 rounded flex items-center justify-center text-sm font-black animate-pulse-glow"
                style={{
                  background: "oklch(0.85 0.15 198 / 15%)",
                  border: "1px solid oklch(0.85 0.15 198 / 70%)",
                  color: "var(--neon-cyan)",
                }}
              >
                A
              </div>
              <div className="leading-none">
                <div
                  className="text-xs font-black uppercase tracking-[0.2em]"
                  style={{ color: "var(--neon-cyan)" }}
                >
                  ASTRA
                </div>
                <div className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
                  GALLERY
                </div>
              </div>
            </div>

            {/* Nav */}
            <nav
              className="hidden md:flex items-center gap-1 flex-1 justify-center"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => (
                <button
                  key={link}
                  type="button"
                  data-ocid={`nav.${link.toLowerCase()}.link`}
                  onClick={() => {
                    if (link === "Upload") {
                      setUploadOpen(true);
                      return;
                    }
                    setActiveNav(link);
                  }}
                  className="px-3 py-1.5 text-xs uppercase tracking-wider rounded transition-all duration-200"
                  style={{
                    color:
                      activeNav === link
                        ? "var(--neon-cyan)"
                        : "oklch(0.75 0.02 240)",
                    textShadow:
                      activeNav === link
                        ? "0 0 8px oklch(0.85 0.15 198 / 60%)"
                        : "none",
                    borderBottom:
                      activeNav === link
                        ? "1px solid oklch(0.85 0.15 198 / 70%)"
                        : "1px solid transparent",
                  }}
                >
                  {link}
                </button>
              ))}
            </nav>

            {/* Search + Upload */}
            <div className="flex items-center gap-2 ml-auto">
              <div className="relative hidden sm:block">
                <Search
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none"
                  style={{ color: "var(--neon-cyan-dim)" }}
                />
                <input
                  data-ocid="header.search_input"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search images..."
                  className="pl-8 pr-3 py-1.5 text-xs rounded-lg bg-transparent outline-none w-44 transition-all focus:w-56"
                  style={{
                    border: "1px solid oklch(0.85 0.15 198 / 30%)",
                    color: "oklch(0.97 0.01 240)",
                  }}
                />
              </div>
              <button
                type="button"
                data-ocid="header.upload_button"
                onClick={() => setUploadOpen(true)}
                className="btn-neon-filled flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider"
              >
                <Upload className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Upload</span>
              </button>
            </div>
          </div>
        </header>

        <main>
          {/* Hero */}
          <section
            className="relative text-center py-16 px-4"
            style={{ borderBottom: "1px solid oklch(0.85 0.15 198 / 10%)" }}
          >
            <div
              className="absolute inset-x-0 top-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent 10%, oklch(0.85 0.15 198 / 20%) 50%, transparent 90%)",
              }}
            />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center justify-center gap-2 mb-3">
                <div
                  className="h-px w-16"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, oklch(0.85 0.15 198 / 60%))",
                  }}
                />
                <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Visual Databank
                </span>
                <div
                  className="h-px w-16"
                  style={{
                    background:
                      "linear-gradient(90deg, oklch(0.85 0.15 198 / 60%), transparent)",
                  }}
                />
              </div>
              <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight leading-none mb-4">
                <span className="text-foreground">EXPLORE THE </span>
                <span className="neon-text">COSMOS</span>
              </h1>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                A decentralized image archive — upload, share, and explore
                visual transmissions from across the network.
              </p>
              <div className="flex items-center justify-center gap-4 mt-6">
                <button
                  type="button"
                  data-ocid="hero.upload_button"
                  onClick={() => setUploadOpen(true)}
                  className="btn-neon-filled flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wider"
                >
                  <Zap className="w-4 h-4" />
                  Transmit Image
                </button>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Grid3X3
                    className="w-3.5 h-3.5"
                    style={{ color: "var(--neon-cyan)" }}
                  />
                  <span>
                    <span style={{ color: "var(--neon-cyan)" }}>
                      {images.length}
                    </span>{" "}
                    images in archive
                  </span>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Gallery */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div
                  className="w-1 h-5 rounded-full"
                  style={{
                    background: "var(--neon-cyan)",
                    boxShadow: "0 0 8px var(--neon-cyan)",
                  }}
                />
                <h2
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: "var(--neon-cyan)" }}
                >
                  Image Archive
                </h2>
              </div>
              {search && (
                <span className="text-xs text-muted-foreground">
                  {filtered.length} results for &ldquo;{search}&rdquo;
                </span>
              )}
            </div>

            {isLoading ? (
              <div
                data-ocid="gallery.loading_state"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {SKELETON_IDS.map((id) => (
                  <div
                    key={id}
                    className="rounded-lg overflow-hidden animate-pulse"
                    style={{
                      background: "oklch(0.12 0.025 240)",
                      border: "1px solid oklch(0.85 0.15 198 / 15%)",
                    }}
                  >
                    <div className="aspect-[4/3]" />
                    <div className="p-3 space-y-2">
                      <div
                        className="h-3 rounded"
                        style={{
                          background: "oklch(0.18 0.03 240)",
                          width: "60%",
                        }}
                      />
                      <div
                        className="h-2 rounded"
                        style={{
                          background: "oklch(0.15 0.025 240)",
                          width: "40%",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <motion.div
                data-ocid="gallery.empty_state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{
                    background: "oklch(0.85 0.15 198 / 8%)",
                    border: "1px solid oklch(0.85 0.15 198 / 30%)",
                  }}
                >
                  <Grid3X3
                    className="w-8 h-8"
                    style={{ color: "var(--neon-cyan-dim)" }}
                  />
                </div>
                <p
                  className="text-sm font-semibold uppercase tracking-widest mb-2"
                  style={{ color: "var(--neon-cyan-dim)" }}
                >
                  {search ? "No transmissions found" : "Archive is empty"}
                </p>
                <p className="text-xs text-muted-foreground mb-6">
                  {search
                    ? "Try a different search query"
                    : "Be the first to transmit an image to the network"}
                </p>
                {!search && (
                  <button
                    type="button"
                    data-ocid="gallery.upload_button"
                    onClick={() => setUploadOpen(true)}
                    className="btn-neon px-5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider"
                  >
                    Upload First Image
                  </button>
                )}
              </motion.div>
            ) : (
              <>
                <motion.div
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                  <AnimatePresence mode="popLayout">
                    {visible.map((img, i) => (
                      <GalleryCard
                        key={img.id}
                        image={img}
                        index={i}
                        onDelete={handleDelete}
                        onClick={() => setLightboxImage(img)}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>

                {hasMore && (
                  <div className="flex justify-center mt-10">
                    <button
                      type="button"
                      data-ocid="gallery.pagination_next"
                      onClick={() => setVisibleCount((p) => p + PAGE_SIZE)}
                      className="btn-neon flex items-center gap-2 px-8 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider"
                    >
                      <span>Load More</span>
                      <span className="text-muted-foreground">
                        ({filtered.length - visibleCount} remaining)
                      </span>
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        </main>

        {/* Footer */}
        <footer
          className="relative mt-10"
          style={{
            background: "oklch(0.09 0.02 240 / 95%)",
            borderTop: "1px solid oklch(0.85 0.15 198 / 20%)",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded flex items-center justify-center text-xs font-black"
                  style={{
                    background: "oklch(0.85 0.15 198 / 10%)",
                    border: "1px solid oklch(0.85 0.15 198 / 40%)",
                    color: "var(--neon-cyan)",
                  }}
                >
                  A
                </div>
                <div className="leading-none">
                  <div
                    className="text-xs font-black uppercase tracking-[0.2em]"
                    style={{ color: "var(--neon-cyan)" }}
                  >
                    ASTRA
                  </div>
                  <div className="text-[8px] uppercase tracking-[0.3em] text-muted-foreground">
                    GALLERY
                  </div>
                </div>
              </div>

              <nav
                className="flex items-center gap-4"
                aria-label="Footer navigation"
              >
                {["Explore", "About", "Guidelines", "Contact"].map((link) => (
                  <button
                    key={link}
                    type="button"
                    data-ocid={`footer.${link.toLowerCase()}.link`}
                    className="text-xs transition-colors"
                    style={{
                      color:
                        link === "Explore"
                          ? "var(--neon-cyan)"
                          : "oklch(0.55 0.03 240)",
                    }}
                  >
                    {link}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-3">
                {[
                  { Icon: SiDiscord, label: "Discord" },
                  { Icon: SiReddit, label: "Reddit" },
                  { Icon: SiX, label: "X" },
                ].map(({ Icon, label }) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    className="w-7 h-7 rounded flex items-center justify-center transition-all hover:scale-110"
                    style={{
                      background: "oklch(0.85 0.15 198 / 8%)",
                      border: "1px solid oklch(0.85 0.15 198 / 30%)",
                      color: "var(--neon-cyan)",
                    }}
                  >
                    <Icon size={13} />
                  </button>
                ))}
              </div>
            </div>

            <div
              className="text-center mt-4 pt-4"
              style={{ borderTop: "1px solid oklch(0.85 0.15 198 / 10%)" }}
            >
              <p className="text-xs text-muted-foreground">
                &copy; {new Date().getFullYear()}. Built with ❤️ using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:underline"
                  style={{ color: "var(--neon-cyan)" }}
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>

      <UploadModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onUpload={handleUpload}
      />
      <Lightbox
        image={lightboxImage}
        images={visible}
        onClose={() => setLightboxImage(null)}
        onNavigate={setLightboxImage}
      />

      <Toaster
        theme="dark"
        toastOptions={{
          style: {
            background: "oklch(0.12 0.025 240)",
            border: "1px solid oklch(0.85 0.15 198 / 40%)",
            color: "oklch(0.97 0.01 240)",
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <GalleryApp />
    </QueryClientProvider>
  );
}
