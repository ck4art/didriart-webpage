import React from "react";

export function YouTubeVideo({ id, title, caption }: { id: string; title: string; caption: string }) {
    return (
        <figure className="media-block youtube-video">
            <div className="youtube-player">
                <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer" aria-label={`Watch ${title} on YouTube`}>
                    <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
                    <span>{title} · Watch on YouTube</span>
                </a>
            </div>
            <figcaption>{caption} <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">Watch on YouTube</a>.</figcaption>
        </figure>
    );
}
