import { paidStories } from "./magazine";

export type Page = { title: string; description: string };
export const origin = "https://didriart.com";
export const pages: Record<string, Page> = {
    "/": { title: "Christoph Kiefer · Art, science & generative AI", description: "Explore Christoph Kiefer’s paintings, AI images, films and interactive studies, with essays on art, perception and data science." },
    "/ai-art/": { title: "A history of AI art", description: "Follow generative art from early rules and neural textures to diffusion and image editing, with examples from Christoph Kiefer’s studio." },
    "/speedpainting/": { title: "Speedpainting from YouTube to Paints-UNDO", description: "Compare recordings of real brushwork with AI reconstructions of the painting process. Explore keyframes, video models and examples." },
    "/drone-videos/": { title: "Drone videos and aerial photography", description: "Field notes on light, composition and camera movement above a harbour, Zhangjiajie and Schloss Lichtenstein." },
    "/gallery/ai-art/": { title: "AI art gallery", description: "Open selected generative portraits, landscapes and visual studies with notes on the materials, composition and light in each piece." },
    "/gallery/speedpainting/": { title: "Speedpainting gallery", description: "Watch Christoph Kiefer’s Photoshop recordings and Paints-UNDO experiments side by side." },
    "/beyond-average-taste/": { title: "Beyond Average Taste", description: "How do image generators learn preferences, and where does that leave individual taste? A study of aesthetics and creative control." },
    "/diffusion/": { title: "How systems evolve through diffusion", description: "Draw living patterns in a reaction–diffusion simulation and explore the links between physical processes, biology and image generation." },
    "/de/travel/": { title: "Unterwegs in China · Qingdao", description: "Über Peking nach Qingdao, an die Küste und zu den Lichtern der abendlichen Skyline. Der erste Teil meines Reiseberichts." },
    "/de/travel-part-2/": { title: "Unterwegs in China · Zhangjiajie", description: "Mit der Seilbahn in den Nationalpark von Zhangjiajie, zwischen Sandsteinsäulen und durch den Nebel am Tianmen Mountain." },
    "/de/travel-part-3/": { title: "Unterwegs in China · Chongqing", description: "Mit dem Nachtzug nach Chongqing. Hot Pot, Brücken und Straßenzüge in einer Stadt auf vielen Ebenen." },
    "/travel/": { title: "China travel diary · Qingdao", description: "A flight via Beijing, the coast of Qingdao and an evening among the lights of the skyline. Explore the journey on an interactive globe." },
    "/travel-part-2/": { title: "China travel diary · Zhangjiajie", description: "A cable car into Zhangjiajie National Forest Park, sandstone pillars from the air and a misty day on Tianmen Mountain." },
    "/travel-part-3/": { title: "China travel diary · Chongqing", description: "A sleeper train to Chongqing, a first taste of hot pot, and a city of bridges and streets on different levels." },
    "/traditional-art-vs-ai-art/": { title: "Traditional art vs AI art", description: "A short essay on materials, selection and the decisions that make authorship visible in traditional and AI-assisted art." },
    "/flux-2-klein-tutorial/": { title: "FLUX.2 [klein] tutorial", description: "Notes on organising a repeatable FLUX.2 [klein] workflow, stabilising the composition and refining selected details." },
    "/personalens/": { title: "PersonaLens and identity in portraits", description: "How distance, stylisation and framing shape the way a person appears in an image." },
    "/impressum/": { title: "Impressum · Site information", description: "Publisher and contact information for Christoph Kiefer in Freiburg, Germany." },
    "/privacy/": { title: "Privacy policy", description: "How didri.art handles hosting, newsletter registration, contact requests, local preferences and external media." },
    "/terms/": { title: "Terms of use", description: "Information about using artwork, linking to articles, requesting commissions and accessing paid articles through Substack." },
    "/cookies/": { title: "Cookie settings", description: "Manage optional content from YouTube, Instagram and X and reset saved preferences for didri.art." },
    ...Object.fromEntries(paidStories.map(({ slug, en }) => ["/" + slug + "/", { title: en.title, description: en.deck }]))
};

export const canonicalPath = (path: string) => path.endsWith("/") ? path : path + "/";

// Only accept known internal routes, including the original magazine aliases.
export function legacyTarget(hash: string) {
    if (!hash.startsWith("#/")) return;
    const url = new URL(origin + hash.slice(1));
    const path = canonicalPath(url.pathname.replace(/^\/magazine\//, "/"));
    if (Object.prototype.hasOwnProperty.call(pages, path)) return path + url.search + url.hash;
}
