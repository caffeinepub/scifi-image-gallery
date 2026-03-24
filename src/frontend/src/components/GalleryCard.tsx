import { Calendar, Eye, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Image } from "../backend";

interface GalleryCardProps {
  image: Image;
  index: number;
  onDelete: (id: string) => void;
  onClick: () => void;
}

export function GalleryCard({
  image,
  index,
  onDelete,
  onClick,
}: GalleryCardProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDeleting(true);
    onDelete(image.id);
  };

  const formattedDate = new Date(
    Number(image.timestamp) / 1_000_000,
  ).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <motion.div
      data-ocid={`gallery.item.${index + 1}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.07 }}
      className="card-scifi rounded-lg overflow-hidden cursor-pointer group relative"
      onClick={onClick}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-space-mid">
        {!imgLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-cyan-neon/30 border-t-cyan-neon rounded-full animate-spin" />
          </div>
        )}
        <img
          src={image.blob.getDirectURL()}
          alt={image.title}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setImgLoaded(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-space-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{
              background: "oklch(0.85 0.15 198 / 20%)",
              border: "1px solid oklch(0.85 0.15 198 / 60%)",
            }}
          >
            <Eye className="w-5 h-5" style={{ color: "var(--neon-cyan)" }} />
          </div>
        </div>
        <div
          className="absolute inset-x-0 h-px opacity-0 group-hover:opacity-30 transition-opacity"
          style={{
            bottom: "40%",
            background:
              "linear-gradient(90deg, transparent, oklch(0.85 0.15 198), transparent)",
          }}
        />
      </div>

      <div className="p-3" style={{ background: "oklch(0.09 0.02 240 / 90%)" }}>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground truncate">
              {image.title}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              {image.uploader && (
                <span
                  className="text-xs"
                  style={{ color: "var(--neon-cyan-dim)" }}
                >
                  {image.uploader}
                </span>
              )}
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                {formattedDate}
              </span>
            </div>
          </div>
          <button
            type="button"
            data-ocid={`gallery.delete_button.${index + 1}`}
            onClick={handleDelete}
            disabled={deleting}
            className="flex-shrink-0 w-7 h-7 rounded flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-red-500/20"
            style={{ border: "1px solid oklch(0.62 0.22 25 / 50%)" }}
            aria-label="Delete image"
          >
            <Trash2 className="w-3.5 h-3.5 text-destructive" />
          </button>
        </div>
      </div>

      <div
        className="absolute top-0 left-0 w-3 h-3 border-t border-l opacity-60"
        style={{ borderColor: "var(--neon-cyan)" }}
      />
      <div
        className="absolute top-0 right-0 w-3 h-3 border-t border-r opacity-60"
        style={{ borderColor: "var(--neon-cyan)" }}
      />
    </motion.div>
  );
}
