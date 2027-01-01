"use client";

import { Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Play button next to a free lesson in the curriculum. Opens the YouTube video in a popup.
// Hidden until the video's publish time, so nobody sees a private/scheduled video.
// Without publishAt (the hero button, for a video that is already public) it shows right away.
export default function FreeLessonButton({ videoId, publishAt, title, watchLabel, freeLabel, closeLabel, place, className }) {
    const [ready, setReady] = useState(!publishAt);
    const [open, setOpen] = useState(false);
    const closeRef = useRef(null);
    const openerRef = useRef(null);

    useEffect(() => {
        if (!publishAt) return;
        // ?free_preview=1 shows every button before its date (for checking the page only).
        const preview = new URLSearchParams(window.location.search).get("free_preview") === "1";
        setReady(preview || Date.now() >= Date.parse(publishAt));
    }, [publishAt]);

    useEffect(() => {
        if (!open) return undefined;
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", onKey);
        closeRef.current?.focus();
        return () => {
            document.body.style.overflow = prev;
            document.removeEventListener("keydown", onKey);
            openerRef.current?.focus();
        };
    }, [open]);

    if (!ready) return null;

    return (
        <>
            <button
                ref={openerRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-label={`${watchLabel}: ${title}`}
                data-track="course_free_lesson_play"
                data-track-place={place || videoId}
                className={
                    className ||
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-main/15 py-1 pe-3 ps-1 text-xs font-semibold text-main transition-colors hover:bg-main hover:text-neutral-900"
                }
            >
                <span className="grid size-6 place-items-center rounded-full bg-main text-neutral-900">
                    <Play className="size-3 fill-current rtl:-scale-x-100" aria-hidden="true" />
                </span>
                {freeLabel}
            </button>
            {open &&
                createPortal(
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={title}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
                        onClick={() => setOpen(false)}
                    >
                        <div className="relative w-full max-w-[960px]" onClick={(e) => e.stopPropagation()}>
                            <div className="mb-3 flex items-center gap-3">
                                <p className="flex-1 truncate text-[15px] font-semibold text-white">{title}</p>
                                <button
                                    ref={closeRef}
                                    type="button"
                                    onClick={() => setOpen(false)}
                                    aria-label={closeLabel}
                                    className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-main hover:text-main"
                                >
                                    <X className="size-5" aria-hidden="true" />
                                </button>
                            </div>
                            <div className="aspect-video w-full overflow-hidden rounded-[14px] border border-main/30 bg-black shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
                                <iframe
                                    className="size-full"
                                    src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                                    title={title}
                                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                                    allowFullScreen
                                />
                            </div>
                        </div>
                    </div>,
                    document.body
                )}
        </>
    );
}
