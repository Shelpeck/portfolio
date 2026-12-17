"use client";

import { ArrowUpRightIcon, DownloadIcon } from "@/assets/icons/UiIcons";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

const CV_URL = "/CV.pdf";
const CV_FILENAME = "Yershat_Khabdrashit_CV.pdf";

type Props = {
  /** "header" is the compact white button, "card" is the full-width blue one */
  variant?: "header" | "card";
};

const FileIcon = () => (
  <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M10 9H8" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const CVViewer = ({ variant = "header" }: Props) => {
  const t = useTranslations("CV");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // Sync React state with the native <dialog> (Esc closes it natively)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const trigger =
    variant === "header"
      ? "inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-sm font-semibold whitespace-nowrap text-primary transition hover:bg-slate-200 active:scale-[0.98]"
      : "inline-flex w-full items-center justify-center gap-2 rounded-xl bg-secondary px-4 py-2.5 text-sm font-semibold text-primary shadow-lg shadow-secondary/20 transition hover:bg-[#6cb2ff] active:scale-[0.98]";

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={`cursor-pointer ${trigger}`}>
        <FileIcon />
        <span>{t("view")}</span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // Click on the backdrop closes the viewer
          if (e.target === dialogRef.current) setOpen(false);
        }}
        aria-label={t("title")}
        className="m-auto h-[min(92dvh,1100px)] w-[min(96vw,980px)] max-w-none overflow-hidden rounded-2xl border border-white/10 bg-surface p-0 text-slate-200 shadow-2xl shadow-black/60 backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        {open && (
          <div className="flex h-full flex-col">
            {/* Toolbar */}
            <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3 sm:px-5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-secondary/10 text-secondary">
                <FileIcon />
              </span>
              <p className="min-w-0 flex-1 truncate text-sm font-semibold text-white">{t("title")}</p>
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-white/4 px-3 py-1.5 text-sm text-slate-200 transition hover:bg-white/8 sm:inline-flex"
              >
                <ArrowUpRightIcon width={14} height={14} />
                {t("open")}
              </a>
              <a
                href={CV_URL}
                download={CV_FILENAME}
                className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-sm font-semibold text-primary transition hover:bg-[#6cb2ff]"
              >
                <DownloadIcon width={14} height={14} />
                {t("download")}
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t("close")}
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg text-slate-400 transition hover:bg-white/8 hover:text-white"
              >
                <CloseIcon />
              </button>
            </div>

            {/* PDF. Phones that can't show PDFs inline get the fallback inside <object> */}
            <object data={`${CV_URL}#view=FitH`} type="application/pdf" className="h-full w-full flex-1 bg-white">
              <div className="flex h-full flex-col items-center justify-center gap-4 bg-surface p-8 text-center">
                <p className="max-w-xs text-sm text-slate-400">{t("fallback")}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <a
                    href={CV_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white"
                  >
                    <ArrowUpRightIcon width={14} height={14} />
                    {t("open")}
                  </a>
                  <a
                    href={CV_URL}
                    download={CV_FILENAME}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-4 py-2 text-sm font-semibold text-primary"
                  >
                    <DownloadIcon width={14} height={14} />
                    {t("download")}
                  </a>
                </div>
              </div>
            </object>
          </div>
        )}
      </dialog>
    </>
  );
};

export default CVViewer;
