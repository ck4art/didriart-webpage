import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const { pages, origin, legacyTarget } = await import(pathToFileURL(resolve("node_modules/.vite/ssg/static.mjs")).href);
const get = file => readFile("dist" + file, "utf8");
const sitemap = await get("/sitemap.xml");
const titles = new Set(), descriptions = new Set();
const paths = Object.keys(pages);
assert.equal((await get("/CNAME")).trim(), new URL(origin).hostname);
assert.ok((await get("/robots.txt")).includes(origin + "/sitemap.xml"));
for (const path of paths) {
    const html = await get(path + "index.html");
    assert.ok(sitemap.includes("<loc>" + origin + path + "</loc>"));
    assert.ok(html.includes('rel="canonical" href="' + origin + path + '"'), path);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, path);
    assert.match(html, /<title>.+ \| didri\.art<\/title>/);
    titles.add(html.match(/<title>(.+?)<\/title>/)[1]);
    descriptions.add(html.match(/name="description" content="(.+?)"/)[1]);
    assert.doesNotMatch(html, /<iframe|(?:src|poster)="(?:https?:|file:)|href="#|noindex/);
    assert.equal(legacyTarget("#" + path.slice(0, -1)), path === "/" ? undefined : path);
    for (const [, ref] of html.matchAll(/(?:href|src|poster)="(\/[^"]*)"/g)) {
        const url = decodeURIComponent(ref);
        if (url.startsWith("/assets/")) assert.ok((await stat("dist" + url)).isFile(), url);
        else assert.ok(pages[url], path + " links to " + url);
    }
    const forms = [...html.matchAll(/<form\b.*?<\/form>/gs)].map(m => m[0]);
    assert.equal(forms.length, 2);
    assert.match(forms[0], /sibforms\.com\/serve\//);
    assert.match(forms[0], /type="checkbox"[^>]+name="MESSAGE"/);
    assert.doesNotMatch(forms[0], /textarea/);
    assert.match(forms[1], /mailto:ck@didriart.com/);
    assert.doesNotMatch(forms[1], /sibforms|name="EMAIL"/);
    assert.match(html, /linkedin.com\/in\/christophkiefer\//);
    for (const info of ["terms","privacy","impressum","cookies"]) assert.ok(html.includes('href="/' + info + '/"'));
}
assert.equal(titles.size, paths.length);
assert.equal(descriptions.size, paths.length);
assert.equal(legacyTarget("#/magazine/from-prompt-to-process"), "/from-prompt-to-process/");
assert.equal(legacyTarget("#/ai-art?ref=news#ai-gallery"), "/ai-art/?ref=news#ai-gallery");
assert.equal(legacyTarget("#//example.com"), undefined);
const home = await get("/index.html");
assert.equal((home.match(/class="premium-label"/g) ?? []).length, 2);
assert.match(home, /href="\/gallery\/speedpainting\/"/);
assert.match(home, /href="\/gallery\/ai-art\/"/);
assert.match(await get("/gallery/speedpainting/index.html"), /My Photoshop recording/);
for (const slug of ["travel","travel-part-2","travel-part-3"]) {
    assert.match(await get("/de/"+slug+"/index.html"), /<html lang="de">/);
    assert.match(await get("/"+slug+"/index.html"), /Deutsches Original lesen/);
}
for (const slug of ["from-prompt-to-process","reading-a-generated-image"]) {
    assert.match(await get("/"+slug+"/index.html"), /didriartmagazine\.substack\.com\/subscribe/);
}
console.log("Passed checks for " + paths.length + " static pages, metadata, assets, internal links, form separation, embeds, premium and legacy URLs.");
