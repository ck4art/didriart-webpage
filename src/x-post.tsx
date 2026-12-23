import { ExternalMedia } from "./preferences";
import { useEffect, useRef, useState } from "react";
import "./x-post.css";

type XWidgets = {
    widgets: {
        createTweet(id: string, target: HTMLElement, options: Record<string, unknown>): Promise<HTMLElement | undefined>;
    };
};

let widgetsPromise: Promise<XWidgets> | undefined;

function loadWidgets() {
    const xWindow = window as Window & { twttr?: XWidgets };
    if (xWindow.twttr?.widgets) return Promise.resolve(xWindow.twttr);
    if (!widgetsPromise) {
        widgetsPromise = new Promise<XWidgets>((resolve, reject) => {
            const script = document.createElement("script");
            const fail = () => {
                window.clearTimeout(timeout);
                script.remove();
                reject(new Error("X embed unavailable"));
            };
            const timeout = window.setTimeout(fail, 15000);
            script.src = "https://platform.x.com/widgets.js";
            script.async = true;
            script.onload = () => {
                window.clearTimeout(timeout);
                if (xWindow.twttr?.widgets) resolve(xWindow.twttr);
                else fail();
            };
            script.onerror = fail;
            document.head.appendChild(script);
        }).catch((error) => {
            widgetsPromise = undefined;
            throw error;
        });
    }
    return widgetsPromise;
}

type PostProps = { id: string; href: string; caption: string };

export function XPost(props: PostProps) {
    return <ExternalMedia provider="X" fallback={<a href={props.href} target="_blank" rel="noreferrer">{props.caption}</a>}>
        <Post {...props} />
    </ExternalMedia>;
}

function Post({ id, href, caption }: PostProps) {
    const container = useRef<HTMLDivElement>(null);
    const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");

    useEffect(() => {
        const host = container.current;
        if (!host) return;
        // Give each mount its own node so a late widget cannot alter a newer render.
        const target = document.createElement("div");
        host.appendChild(target);
        let cancelled = false;
        setStatus("loading");
        const timeout = window.setTimeout(() => {
            if (!cancelled) setStatus("unavailable");
        }, 20000);

        loadWidgets()
            .then((x) => cancelled ? undefined : x.widgets.createTweet(id, target, {
                conversation: "none", dnt: true, lang: "en", theme: "light", width: 550,
            }))
            .then((embed) => {
                if (!cancelled) setStatus(embed ? "ready" : "unavailable");
            })
            .catch(() => {
                if (!cancelled) setStatus("unavailable");
            })
            .finally(() => window.clearTimeout(timeout));

        return () => {
            cancelled = true;
            window.clearTimeout(timeout);
            target.remove();
        };
    }, [id]);

    return (
        <figure className="media-block x-post">
            <div ref={container} className="x-post-widget" />
            {status !== "ready" && <p className="x-post-status" role="status">
                {status === "loading" ? "Loading X post…" : "The X post could not be loaded in this browser."}
                {" "}<a href={href} target="_blank" rel="noreferrer">View the original post on X</a>.
            </p>}
            <figcaption>{caption}</figcaption>
        </figure>
    );
}
