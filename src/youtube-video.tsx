import { ExternalMedia } from "./preferences";
import React from "react";

export function YouTubeVideo({ id, title, caption }: { id: string; title: string; caption: string }) {
    return (
        <figure className="media-block youtube-video">
            <ExternalMedia provider="YouTube">
            <div className="youtube-player">
                <iframe
                    src={`https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0&origin=${encodeURIComponent(typeof window !== "undefined" ? window.location.origin : "https://didriart.com")}`}
                    title={title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                />
            </div>
            </ExternalMedia>
            <figcaption>{caption} <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">Watch on YouTube</a>.</figcaption>
        </figure>
    );
}
