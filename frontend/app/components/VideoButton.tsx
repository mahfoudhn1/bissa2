"use client";

import { useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { useLang } from "../i18n";

type Props = {
  children: ReactNode;
  className?: string;
  label: string;
  closeLabel?: string;
};

// Bouton qui lit la vidéo BissaLab dans une fenêtre par-dessus la page
export default function VideoButton({ children, className, label, closeLabel }: Props) {
  const { t } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" onClick={show} aria-label={label} className={`cursor-pointer ${className ?? ""}`}>
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-label={label}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/80"
      >
        {open && (
          <div className="relative">
            <video
              src="/bissalab-video.mp4"
              controls
              autoPlay
              playsInline
              className="block aspect-[9/16] rounded-3xl bg-black"
              style={{ height: "min(82dvh, 160vw)" }}
            />
            <button
              type="button"
              onClick={close}
              aria-label={closeLabel ?? t("Fermer la vidéo")}
              className="absolute right-3 top-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-[#083344] shadow-lg"
            >
              <X size={22} />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
