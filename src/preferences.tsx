import React, { createContext, useContext, useState } from "react";
import { Link } from "react-router-dom";

const providers = ["YouTube", "Instagram", "X"] as const;
type Provider = typeof providers[number];
type Permissions = Record<Provider, boolean>;
const denied: Permissions = { YouTube: false, Instagram: false, X: false };
const key = "didri.embeds.v1";
const MediaContext = createContext({ choices: denied, change: (_p: Provider, _value: boolean) => {} });

function readChoices(): Permissions {
    try {
        const saved = JSON.parse(sessionStorage.getItem(key) || "{}");
        return { YouTube: saved.YouTube === true, Instagram: saved.Instagram === true, X: saved.X === true };
    } catch { return denied; }
}

export function Preferences({ children }: { children: React.ReactNode }) {
    const [choices, setChoices] = useState(readChoices);
    function change(provider: Provider, value: boolean) {
        const next = { ...choices, [provider]: value };
        setChoices(next);
        try { sessionStorage.setItem(key, JSON.stringify(next)); } catch { /* in-memory only */ }
        // Unmounting an X post alone leaves the provider's script running.
        if (provider === "X" && !value && document.querySelector('script[src="https://platform.x.com/widgets.js"]')) {
            window.location.reload();
        }
    }
    return <MediaContext.Provider value={{ choices, change }}>{children}</MediaContext.Provider>;
}

export function ExternalMedia({ provider, children, fallback }: { provider: Provider; fallback?: React.ReactNode; children: React.ReactNode }) {
    const { choices, change } = useContext(MediaContext);
    if (choices[provider]) return <>{children}</>;
    return <div className="media-gate">
        {fallback}
        <p>Allow {provider} embeds for this tab? {provider} can receive your IP address and use cookies. <Link to="/privacy/">Privacy policy</Link></p>
        <button type="button" onClick={() => change(provider, true)}>Allow {provider} embeds</button>
    </div>;
}

export function CookieSettings() {
    const { choices, change } = useContext(MediaContext);
    return <>
        <p>External players and social posts are off by default. Allowing a provider loads its embeds in this tab and can share your IP address, browser details and page information. The provider may use cookies and process data outside the EU.</p>
        <fieldset className="provider-list">
            <legend>Allow external media in this tab</legend>
            {providers.map(p => <label key={p}>
                <input type="checkbox" checked={choices[p]} onChange={event => change(p, event.target.checked)} /> {p}
            </label>)}
        </fieldset>
        <p>Uncheck a provider to stop future embeds. You can remove cookies previously set by other websites in your browser settings.</p>
        <h2>Site preferences</h2>
        <p>Language, appearance and interactive study preferences are saved in this browser when you change them. Resetting also turns off all external media in this tab.</p>
        <button type="button" className="site-action" onClick={() => {
            try {
                for (const name of ["theme", "language", "didri.intro.mode", "didri.3d.muster", "didri.3d.atlas"]) localStorage.removeItem(name);
            } catch { /* Storage is disabled. */ }
            try { sessionStorage.removeItem(key); } catch { /* Storage is disabled. */ }
            window.location.reload();
        }}>Reset site preferences</button>
        <p><Link to="/privacy/">Read the privacy policy</Link></p>
    </>;
}
