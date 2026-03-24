import { Calendar, ChevronLeft, ChevronRight, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import type { Image } from "../backend";

interface LightboxProps {
  image: Image | null;
  images: Image[];
  onClose: () => void;
  onNavigate: (image: Image) => void;
}

export function Lightbox({
  image,
  images,
  onClose,
  onNavigate,
}: LightboxProps) {
  const currentIndex = image
    ? images.findIndex((img) => img.id === image.id)
    : -1;

  useEffect(() => {
    if (!image) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && currentIndex > 0)
        onNavigate(images[currentIndex - 1]);
      if (e.key === "ArrowRight" && currentIndex < images.length - 1)
        onNavigate(images[currentIndex + 1]);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [image, currentIndex, images, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          data-ocid="lightbox.modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 flex items-center justify-center p-4 z-50"
          style={{ background: "oklch(0.05 0.01 240 / 92%)" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between px-4 py-3 rounded-t-lg"
              style={{
                background: "oklch(0.11 0.022 240 / 95%)",
                borderTop: "1px solid oklch(0.85 0.15 198 / 50%)",
                borderLeft: "1px solid oklch(0.85 0.15 198 / 50%)",
                borderRight: "1px solid oklch(0.85 0.15 198 / 50%)",
                boxShadow: "0 0 20px oklch(0.85 0.15 198 / 30%)",
              }}
            >
              <div>
                <h2
                  className="text-sm font-semibold uppercase tracking-widest"
                  style={{ color: "var(--neon-cyan)" }}
                >
                  {image.title}
                </h2>
                <div className="flex items-center gap-3 mt-0.5">
                  {image.uploader && (
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <User className="w-3 h-3" />
                      {image.uploader}
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {new Date(
                      Number(image.timestamp) / 1_000_000,
                    ).toLocaleDateString()}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {currentIndex + 1} / {images.length}
                  </span>
                </div>
              </div>
              <button
                type="button"
                data-ocid="lightbox.close_button"
                onClick={onClose}
                className="w-8 h-8 rounded flex items-center justify-center transition-colors hover:bg-white/10"
                style={{ border: "1px solid oklch(0.85 0.15 198 / 30%)" }}
                aria-label="Close lightbox"
              >
                <X className="w-4 h-4" style={{ color: "var(--neon-cyan)" }} />
              </button>
            </div>

            <div
              className="relative flex-1 overflow-hidden"
              style={{
                background: "oklch(0.08 0.015 240)",
                border: "1px solid oklch(0.85 0.15 198 / 40%)",
                borderTop: "none",
                borderBottom: "none",
              }}
            >
              <img
                src={image.blob.getDirectURL()}
                alt={image.title}
                className="w-full max-h-[65vh] object-contain"
              />

              {currentIndex > 0 && (
                <button
                  type="button"
                  data-ocid="lightbox.pagination_prev"
                  onClick={() => onNavigate(images[currentIndex - 1])}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all"
                  style={{
                    background: "oklch(0.11 0.022 240 / 80%)",
                    border: "1px solid oklch(0.85 0.15 198 / 50%)",
                  }}
                  aria-label="Previous image"
                >
                  <ChevronLeft
                    className="w-5 h-5"
                    style={{ color: "var(--neon-cyan)" }}
                  />
                </button>
              )}
              {currentIndex < images.length - 1 && (
                <button
                  type="button"
                  data-ocid="lightbox.pagination_next"
                  onClick={() => onNavigate(images[currentIndex + 1])}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all"
                  style={{
                    background: "oklch(0.11 0.022 240 / 80%)",
                    border: "1px solid oklch(0.85 0.15 198 / 50%)",
                  }}
                  aria-label="Next image"
                >
                  <ChevronRight
                    className="w-5 h-5"
                    style={{ color: "var(--neon-cyan)" }}
                  />
                </button>
              )}
            </div>

            <div
              className="h-1 rounded-b-lg"
              style={{
                background:
                  "linear-gradient(90deg, transparent, oklch(0.85 0.15 198 / 60%), transparent)",
                border: "1px solid oklch(0.85 0.15 198 / 40%)",
                borderTop: "none",
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
