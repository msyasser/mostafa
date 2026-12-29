"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// The Android row of the download list: one button that opens a popup with the Google Play steps in detail.
// The native <dialog> keeps the focus inside, closes on Escape and gives the focus back to the button.
export default function AndroidSteps({ name, badge, title, intro, steps, help, closeLabel }) {
    const dialogRef = useRef(null);
    const [open, setOpen] = useState(false);

    // The page behind the popup must not scroll.
    useEffect(() => {
        if (!open) return undefined;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previous;
        };
    }, [open]);

    const show = () => {
        dialogRef.current?.showModal();
        setOpen(true);
    };
    const close = () => dialogRef.current?.close();

    return (
        <>
            <button
                type="button"
                onClick={show}
                aria-haspopup="dialog"
                data-track="tasks_widget_android_steps_open"
                className="flex min-h-[64px] w-full cursor-pointer flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 text-start transition-colors duration-150 hover:bg-[#211C17] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#F4D9B6]"
            >
                <span className="text-sm font-medium text-[#FAF7F2]">{name}</span>
                {/* eslint-disable-next-line @next/next/no-img-element -- fixed-size badge, nothing to optimise */}
                <img src={badge.src} alt={badge.alt} width={badge.width} height={40} className="h-10 w-auto max-w-none shrink-0" />
            </button>

            <dialog
                ref={dialogRef}
                aria-labelledby="android-steps-title"
                onClose={() => setOpen(false)}
                onClick={(event) => event.target === event.currentTarget && close()}
                className="m-auto max-h-[88dvh] w-[calc(100%-32px)] max-w-[520px] overflow-y-auto overscroll-contain rounded-[22px] border border-[#3D342B] bg-[#171411] p-0 text-start text-[#FAF7F2] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
            >
                <div className="px-5 pb-5 sm:px-7 sm:pb-7">
                    <div className="sticky top-0 z-10 -mx-5 flex items-start justify-between gap-4 bg-[#171411] px-5 pb-2 pt-5 sm:-mx-7 sm:px-7 sm:pt-7">
                        <h2 id="android-steps-title" className="pt-1.5 text-xl font-semibold leading-snug sm:text-2xl">{title}</h2>
                        <button
                            type="button"
                            onClick={close}
                            aria-label={closeLabel}
                            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-[#3D342B] text-neutral-300 transition-colors duration-150 hover:border-main hover:text-main focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D9B6]"
                        >
                            <X className="size-5" aria-hidden="true" />
                        </button>
                    </div>
                    <p className="text-[15px] leading-relaxed text-neutral-300">{intro}</p>

                    <ol className="mt-6">
                        {steps.map((step, index) => (
                            <li key={step.id} className="relative flex gap-4 pb-7 last:pb-0">
                                {index < steps.length - 1 && <span className="absolute bottom-0 start-[17px] top-9 w-px bg-[#3D342B]" aria-hidden="true" />}
                                <span className="relative grid size-9 shrink-0 place-items-center rounded-full border border-main text-sm font-semibold text-main">{index + 1}</span>
                                <div className="min-w-0 flex-1 pt-1">
                                    <h3 className="text-base font-semibold">{step.title}</h3>
                                    <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-300">{step.text}</p>
                                    <a
                                        href={step.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        data-track="tasks_widget_store_click"
                                        data-track-place={step.place}
                                        className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl border border-main/60 px-4 text-sm font-semibold text-main transition-colors duration-150 hover:bg-main hover:text-[#17100B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D9B6]"
                                    >
                                        {step.button}
                                    </a>
                                </div>
                            </li>
                        ))}
                    </ol>

                    <p className="mt-6 rounded-2xl bg-[#211C17] p-4 text-[13px] leading-relaxed text-neutral-300">{help}</p>
                </div>
            </dialog>
        </>
    );
}
