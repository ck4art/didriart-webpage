import { build } from "vite";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Compile a temporary server entry outside the Pages artifact. Vite does not
// resolve browser new URL(..., import.meta.url) references in an SSR build.
const outDir = resolve("node_modules/.vite/ssg");
await build({
    logLevel: "warn",
    plugins: [{
        name: "static-media-urls",
        enforce: "pre",
        transform(code, id) {
            if (!/\/src\/.*\.tsx?$/.test(id)) return;
            const imports = [];
            const body = code.replace(/new URL\("([^"]+)", import\.meta\.url\)\.href/g, (_, src) => {
                const name = "staticAsset" + imports.length;
                imports.push("import " + name + " from " + JSON.stringify(src + "?url") + ";");
                return name;
            });
            if (imports.length) return imports.join("\n") + "\n" + body;
        }
    }],
    build: { ssr: "src/static.tsx", outDir, copyPublicDir: false, rollupOptions: { output: { entryFileNames: "static.mjs" } } }
});

const { pages, origin, render } = await import(pathToFileURL(resolve(outDir, "static.mjs")).href);
const template = await readFile("dist/index.html", "utf8");
const escape = s => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
for (const [path, { title, description }] of Object.entries(pages)) {
    const head = [
        '<title>' + escape(title) + ' | didri.art</title>',
        '<meta name="description" content="' + escape(description) + '">',
        '<link rel="canonical" href="' + origin + path + '">',
        '<meta property="og:url" content="' + origin + path + '">',
        '<meta property="og:title" content="' + escape(title) + ' | didri.art">',
        '<meta property="og:description" content="' + escape(description) + '">'
    ].join("\n    ");
    const headLinks = [];
    const alternate = path.startsWith("/de/") ? path.slice(3) : path;
    if (alternate.startsWith("/travel")) {
        headLinks.push('<link rel="alternate" hreflang="en" href="' + origin + alternate + '">');
        headLinks.push('<link rel="alternate" hreflang="de" href="' + origin + '/de' + alternate + '">');
    }
    const html = template.replace('lang="en"', path.startsWith("/de/") ? 'lang="de"' : 'lang="en"').replace("<title>didri.art</title>", [head, ...headLinks].join("\n    "))
        .replace('<div id="root"></div>', () => '<div id="root">' + render(path) + '</div>');
    await mkdir("dist" + path, { recursive: true });
    await writeFile("dist" + path + "index.html", html);
}
await writeFile("dist/404.html", template.replace("<title>didri.art</title>", '<title>Page not found | didri.art</title><meta name="robots" content="noindex">'));
const urls = Object.keys(pages).map(path => "  <url><loc>" + origin + path + "</loc></url>");
await writeFile("dist/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join("\n") + "\n</urlset>\n");
await writeFile("dist/robots.txt", "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n");
console.log("Rendered", urls.length, "pages and sitemap.");
