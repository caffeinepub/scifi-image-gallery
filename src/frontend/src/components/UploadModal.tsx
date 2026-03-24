import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ImageIcon, Loader2, Upload, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { ExternalBlob } from "../backend";

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
  onUpload: (
    title: string,
    blob: ExternalBlob,
    uploader: string | null,
  ) => Promise<void>;
}

export function UploadModal({ open, onClose, onUpload }: UploadModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [uploader, setUploader] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    if (!f.type.startsWith("image/")) {
      setError("Only image files are supported.");
      return;
    }
    setFile(f);
    setError("");
    const url = URL.createObjectURL(f);
    setPreview(url);
    if (!title) setTitle(f.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "));
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => setIsDragging(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError("Please select an image.");
      return;
    }
    if (!title.trim()) {
      setError("Please enter a title.");
      return;
    }

    setUploading(true);
    setError("");
    setProgress(0);

    try {
      const buffer = await file.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) =>
        setProgress(pct),
      );
      await onUpload(title.trim(), blob, uploader.trim() || null);
      handleClose();
    } catch {
      setError("Upload failed. Please try again.");
      setUploading(false);
    }
  };

  const handleClose = () => {
    setFile(null);
    setPreview(null);
    setTitle("");
    setUploader("");
    setUploading(false);
    setProgress(0);
    setError("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-ocid="upload.modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 flex items-center justify-center p-4 z-50"
          style={{ background: "oklch(0.05 0.01 240 / 85%)" }}
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-lg rounded-lg overflow-hidden"
            style={{
              background: "oklch(0.10 0.022 240)",
              border: "1px solid oklch(0.85 0.15 198 / 50%)",
              boxShadow:
                "0 0 40px oklch(0.85 0.15 198 / 20%), 0 20px 60px oklch(0.05 0.01 240)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-5 py-4"
              style={{ borderBottom: "1px solid oklch(0.85 0.15 198 / 20%)" }}
            >
              <div className="flex items-center gap-2">
                <Upload
                  className="w-4 h-4"
                  style={{ color: "var(--neon-cyan)" }}
                />
                <span
                  className="text-sm font-semibold uppercase tracking-widest"
                  style={{ color: "var(--neon-cyan)" }}
                >
                  Transmit Image
                </span>
              </div>
              <button
                type="button"
                data-ocid="upload.close_button"
                onClick={handleClose}
                className="w-7 h-7 rounded flex items-center justify-center transition-colors hover:bg-white/10"
                aria-label="Close"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              {/* Drop zone - use label for semantic file input association */}
              <label
                htmlFor="dropzone-file-input"
                data-ocid="upload.dropzone"
                onDrop={onDrop}
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                className="relative rounded-lg overflow-hidden cursor-pointer transition-all duration-200 block"
                style={{
                  border: isDragging
                    ? "2px dashed oklch(0.85 0.15 198 / 90%)"
                    : "2px dashed oklch(0.85 0.15 198 / 30%)",
                  background: isDragging
                    ? "oklch(0.85 0.15 198 / 8%)"
                    : "oklch(0.08 0.015 240)",
                  minHeight: "160px",
                }}
              >
                {preview ? (
                  <div className="relative">
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-full max-h-48 object-contain"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setFile(null);
                        setPreview(null);
                        setTitle("");
                      }}
                      className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center bg-black/60"
                      style={{ border: "1px solid oklch(0.85 0.15 198 / 40%)" }}
                    >
                      <X
                        className="w-3.5 h-3.5"
                        style={{ color: "var(--neon-cyan)" }}
                      />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 py-10 px-4 text-center">
                    <ImageIcon
                      className="w-10 h-10"
                      style={{ color: "oklch(0.85 0.15 198 / 40%)" }}
                    />
                    <p
                      className="text-sm font-medium"
                      style={{ color: "var(--neon-cyan-dim)" }}
                    >
                      Drop image here or click to browse
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PNG, JPG, GIF, WEBP supported
                    </p>
                  </div>
                )}
              </label>
              <input
                ref={inputRef}
                id="dropzone-file-input"
                type="file"
                accept="image/*"
                className="hidden"
                data-ocid="upload.upload_button"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFile(f);
                }}
              />

              {/* Title */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="img-title"
                  className="text-xs uppercase tracking-wider"
                  style={{ color: "var(--neon-cyan-dim)" }}
                >
                  Image Title *
                </Label>
                <Input
                  id="img-title"
                  data-ocid="upload.input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter a title for your image"
                  className="bg-transparent text-sm"
                  style={{
                    border: "1px solid oklch(0.85 0.15 198 / 30%)",
                    color: "oklch(0.97 0.01 240)",
                  }}
                />
              </div>

              {/* Uploader name */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="img-uploader"
                  className="text-xs uppercase tracking-wider"
                  style={{ color: "var(--neon-cyan-dim)" }}
                >
                  Your Name (optional)
                </Label>
                <Input
                  id="img-uploader"
                  data-ocid="upload.textarea"
                  value={uploader}
                  onChange={(e) => setUploader(e.target.value)}
                  placeholder="Anonymous"
                  className="bg-transparent text-sm"
                  style={{
                    border: "1px solid oklch(0.85 0.15 198 / 30%)",
                    color: "oklch(0.97 0.01 240)",
                  }}
                />
              </div>

              {error && (
                <p
                  data-ocid="upload.error_state"
                  className="text-xs text-destructive"
                >
                  {error}
                </p>
              )}

              {uploading && progress > 0 && (
                <div data-ocid="upload.loading_state" className="space-y-1">
                  <div
                    className="flex justify-between text-xs"
                    style={{ color: "var(--neon-cyan-dim)" }}
                  >
                    <span>Transmitting...</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div
                    className="h-1 rounded-full overflow-hidden"
                    style={{ background: "oklch(0.15 0.03 240)" }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-200"
                      style={{
                        width: `${progress}%`,
                        background:
                          "linear-gradient(90deg, oklch(0.6 0.1 200), oklch(0.85 0.15 198))",
                      }}
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                data-ocid="upload.submit_button"
                disabled={uploading}
                className="w-full py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: uploading
                    ? "oklch(0.85 0.15 198 / 10%)"
                    : "oklch(0.85 0.15 198 / 15%)",
                  border: "1px solid oklch(0.85 0.15 198 / 70%)",
                  color: "var(--neon-cyan)",
                  boxShadow: uploading
                    ? "none"
                    : "0 0 12px oklch(0.85 0.15 198 / 30%)",
                }}
              >
                {uploading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Transmitting...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" /> Transmit to Network
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
