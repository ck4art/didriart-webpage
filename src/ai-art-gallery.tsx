import React, { useEffect, useRef, useState } from "react";
import { curatedImages } from "./curated-images";

const studies = curatedImages.filter(image => image.kind !== "photography");
type Study = (typeof studies)[number];

export function AiArtGallerySection() {
    const [selected, setSelected] = useState<Study | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    useEffect(() => {
        if (selected && !dialog.current?.open) dialog.current?.showModal();
    }, [selected]);
    const close = () => { dialog.current?.close(); setSelected(null); };
    return <section className="ai-curated-gallery" aria-label="Selected generative image studies">
        <p className="ai-gallery-hint">Open a study to view the complete image and its caption.</p>
        <div className="ai-curated-grid">
            {studies.map(image => <button key={image.id} type="button" className="ai-study-card" onClick={() => setSelected(image)} aria-label={`View ${image.title}`}>
                <img src={image.src} alt={image.title} loading="lazy" />
                <span>{image.title}</span>
            </button>)}
        </div>
        <dialog ref={dialog} className="ai-study-dialog" onCancel={() => setSelected(null)} onClose={() => setSelected(null)} onClick={event => { if (event.target === event.currentTarget) close(); }} aria-label={selected?.title ?? "Image study"}>
            {selected && <div className="ai-study-dialog-content">
                <button type="button" className="ai-study-close" onClick={close} aria-label="Close image view">Close ×</button>
                <img src={selected.src} alt={selected.title} />
                <p>{selected.description}</p>
            </div>}
        </dialog>
    </section>;
}
