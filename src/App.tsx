import { Preferences } from "./preferences";
import { SiteInfo, infoPaths } from "./site-info";
import { canonicalPath, origin, pages } from "./pages";
import { AiArtGallerySection } from "./ai-art-gallery";
import { HeroLight, ArticleStudy, useStudy, reducedMotion } from "./studies/Studies";
import { InstagramReel, type Reel } from "./instagram-reel";
import { YouTubeVideo } from "./youtube-video";
import { XPost } from "./x-post";
import { speedpaintingContent } from "./speedpainting-article";
import { droneContent, droneCover } from "./drone-article";
import { diffusionContent } from "./diffusion-article";
import { paidStories, SubscriptionOffer } from "./magazine";
import { tasteContent, tasteHero } from "./beyond-average-taste";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { AiArtArticle } from "./ai-art-article";
import { Footerdemo } from "../components/ui/footer-section";
import { ImageAutoSlider } from "../components/ui/image-auto-slider";

const heroVideo = new URL("../videos/DiscDiffReverse.mp4", import.meta.url).href;
const speedpaintingImage = new URL("../images/speedpainting/hero-paints-undo.png", import.meta.url).href;
const aiArtImage = new URL("../images/portfolio/AI art.png", import.meta.url).href;
const travelImage = new URL("../images/news/chinapage.jpg", import.meta.url).href;
const diffusionImage = new URL("../images/news/profilepic-small.png.png", import.meta.url).href;
const traditionalImage = new URL("../images/portfolio/traditional_art_vs_AI_art.jpeg", import.meta.url).href;
const fluxImage = new URL("../images/portfolio/Flux_2_klein.jpg", import.meta.url).href;
const personalensImage = new URL("../images/portfolio/Personalens.jpg", import.meta.url).href;
const portraitImage = new URL("../images/people/didriart_c4_skaliert.png", import.meta.url).href;
const doctorVideo = new URL("../videos/doctor3.mp4", import.meta.url).href;
const droneVideo = new URL("../videos/814dc43e870597176cad645798825c03.mp4", import.meta.url).href;
const diffusionVideo = new URL("../videos/DiscDiffReverse.mp4", import.meta.url).href;
const goldStudy = new URL("../videos/gold-and-red-orange.mp4", import.meta.url).href;
const goldPoster = new URL("../videos/gold-and-red-orange.webp", import.meta.url).href;

const chinaImageModules = import.meta.glob("../images/China-Reise/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
    eager: true,
    query: "?url",
    import: "default"
}) as Record<string, string>;

const chinaImage = (...terms: string[]) => {
    const match = Object.entries(chinaImageModules).find(([path]) => {
        const normalizedPath = path.toLowerCase();
        return terms.every((term) => normalizedPath.includes(term.toLowerCase()));
    });

    return match?.[1] ?? travelImage;
};

const chinaAnflugImage = chinaImage("anflug");
const chinaWindImage = chinaImage("wind");
const qingdaoCafeImage = chinaImage("qingdao", "cafe");
const qingdaoSkylineImage = chinaImage("skyline", "night");
const zhangjiajieParkImage = chinaImage("zhangjiajie", "national", "forest", "park");
const zhangjiajieFoodImage = chinaImage("zhangjiajie", "cityfood");
const zhangjiajieWunschImage = chinaImage("wunsch");
const chongqingTrainImage = chinaImage("trainto");
const chongqingFoodImage = chinaImage("imbiss");
const chongqingBridgeImage = chinaImage("br", "chongqing");
const chongqingRiverImage = chinaImage("river");
const chongqingLocalsImage = chinaImage("locals1chongqing1");
const chongqingPanoramaVideo = new URL("../images/China-Reise/ChongQingPanorma.mp4", import.meta.url).href;

const portfolioCards = [
    { title: "Speedpainting Videos", subtitle: "Studio recordings and reconstructed portraits", image: speedpaintingImage, route: "/gallery/speedpainting" },
    { title: "AI Art", subtitle: "Selected portraits, landscapes and visual studies", image: aiArtImage, route: "/gallery/ai-art" },
    { title: "Drone Videos", subtitle: "Art of the landscape", image: droneCover, route: "/drone-videos" }
];

type BlogPost = { title: string; category: string; image: string; route: string; meta?: string; premium?: boolean };

const blogPosts = (language: Language): BlogPost[] => [
    { title: "A history of AI art", category: "Generative art", image: aiArtImage, route: "/ai-art", meta: "August 24, 2022 · Expanded December 10, 2026" },
    { title: "From YouTube to Paints-UNDO", category: "Speedpainting", image: speedpaintingImage, route: "/speedpainting", meta: "March 4, 2025" },
    ...paidStories.map(story => ({
        title: story[language].title,
        category: story[language].category,
        image: story.cover,
        route: "/" + story.slug,
        premium: true,
        meta: story[language].date
    })),
    { title: "Beyond Average Taste", category: "AI, aesthetics & creative control", image: tasteHero, route: "/beyond-average-taste", meta: "July 21, 2026" },
    { title: "How Systems Evolve: A Dive into Diffusion Processes", category: "Diffusion and dissipative processes", image: diffusionImage, route: "/diffusion" },
    { title: "Traveling through China: Experiences Part 1", category: "Exploring China", image: travelImage, route: "/travel", meta: "China, January 31, 2025" },
    { title: "traditional art vs AI art", category: "art theory and opinion", image: traditionalImage, route: "/traditional-art-vs-ai-art" },
    { title: "FLUX.2 [klein] Tutorial", category: "Tutorial", image: fluxImage, route: "/flux-2-klein-tutorial", meta: "January 2026" },
    { title: "Personalens", category: "Essay", image: personalensImage, route: "/personalens" }
];

const translations = {
    en: {
        home: "Home",
        aboutMe: "About me",
        portfolio: "Portfolio",
        blogPost: "Blog Posts",
        contact: "Contact",
        language: "Language",
        english: "English",
        chinese: "Chinese",
        aboutHeader: "Science, art & generative AI",
        aboutTextOne: "I’m Christoph Kiefer, an artist and data professional with an M.Sc. in Molecular Medicine and a background in neuroscience, medical informatics, and data science.",
        aboutTextTwo: "As a co-founder of PersonaLens, I help develop an image-generation product, bringing together scientific thinking, visual judgment, and an interest in creative AI.",
        aboutTextThree: "Here you’ll find paintings and speedpainting videos, AI-generated images and films, drone footage, and articles on art, science, and travel. I’m open to creative collaborations and visual commissions.",
        contactLead: "Collaborations, AI art projects, blog ideas, and visual commissions.",
        heroMotionLabel: "Hero motion",
        heroMotionOn: "On",
        heroMotionOff: "Off"
    },
    ch: {
        home: "首页",
        aboutMe: "关于我",
        portfolio: "作品集",
        blogPost: "博客文章",
        contact: "联系",
        language: "语言",
        english: "英文",
        chinese: "中文",
        aboutHeader: "科学、艺术与生成式 AI",
        aboutTextOne: "我是 Christoph Kiefer，一名艺术创作者和数据专业人士，拥有分子医学硕士学位，背景涵盖神经科学、医学信息学和数据科学。",
        aboutTextTwo: "作为 PersonaLens 的联合创始人，我参与图像生成产品的开发，将科学思维、视觉判断与对创意 AI 的兴趣相结合。",
        aboutTextThree: "这里展示我的绘画与绘画过程视频、AI 生成图像与影片、无人机影像，以及有关艺术、科学和旅行的文章。欢迎开展创意合作或委托视觉创作。",
        contactLead: "合作、AI 艺术项目、博客想法和视觉委托。",
        heroMotionLabel: "动画",
        heroMotionOn: "开",
        heroMotionOff: "关"
    }
} as const;

type Language = keyof typeof translations;

function scrollToPageTop() {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
}

function AnimatedHeroWordmark({ enabled }: { enabled: boolean }) {
    const sourcePieces: ReadonlyArray<{id: string; text: string; targetId?: string; drift: number; opacity: number; scale: number; art?: boolean}> = [
        { id: "d1", text: "d", targetId: "d1", drift: 0, opacity: 1, scale: 1 },
        { id: "i1", text: "i", targetId: "i1", drift: 0, opacity: 1, scale: 1 },
        { id: "ss", text: "sscipative ", drift: 50, opacity: 0, scale: 0.1 },
        { id: "r1", text: "r", targetId: "r1", drift: 0, opacity: 1, scale: 1 },
        { id: "rev", text: "eversed ", drift: 60, opacity: 0, scale: 0.1 },
        { id: "d2", text: "d", targetId: "d2", drift: 0, opacity: 1, scale: 1 },
        { id: "i2", text: "i", targetId: "i2", drift: 0, opacity: 1, scale: 1 },
        { id: "ff", text: "ffusers", drift: 70, opacity: 0, scale: 0.1 },
        { id: "art", text: ".art", targetId: "art", drift: 0, opacity: 1, scale: 1, art: true }
    ] as const;

    const targetPieces = [
        { id: "d1", text: "d" },
        { id: "i1", text: "i" },
        { id: "d2", text: "d" },
        { id: "r1", text: "r" },
        { id: "i2", text: "i" },
        { id: "art", text: ".art" }
    ] as const;

    const wrapperRef = useRef<HTMLDivElement>(null);
    const stageRef = useRef<HTMLSpanElement>(null);
    const sourceLineRef = useRef<HTMLSpanElement>(null);
    const targetLineRef = useRef<HTMLSpanElement>(null);
    const sourceRefs = useRef<Record<string, HTMLSpanElement | null>>({});
    const targetRefs = useRef<Record<string, HTMLSpanElement | null>>({});
    const [pieceVars, setPieceVars] = useState<Record<string, React.CSSProperties>>({});
    const [stageWidth, setStageWidth] = useState(0);

    useLayoutEffect(() => {
        const wrapper = wrapperRef.current;
        const sourceLine = sourceLineRef.current;
        const targetLine = targetLineRef.current;
        const stage = stageRef.current;

        if (!wrapper || !sourceLine || !targetLine || !stage) {
            return undefined;
        }

        const measure = () => {
            const sourceWidth = sourceLine.offsetWidth;
            const targetWidth = targetLine.offsetWidth;
            const nextStageWidth = Math.max(sourceWidth, targetWidth);
            setStageWidth(nextStageWidth);

            const nextVars: Record<string, React.CSSProperties> = {};
            for (const piece of sourcePieces) {
                const sourceEl = sourceRefs.current[piece.id];
                if (!sourceEl) {
                    continue;
                }

                const sx = sourceEl.offsetLeft;
                const targetEl = piece.targetId ? targetRefs.current[piece.targetId] : null;
                const tx = targetEl ? targetEl.offsetLeft : sx + piece.drift;

                nextVars[piece.id] = {
                    ["--sx" as never]: `${sx}px`,
                    ["--tx" as never]: `${tx}px`,
                    ["--target-opacity" as never]: piece.art ? 1 : piece.opacity,
                    ["--target-scale" as never]: piece.scale
                } as React.CSSProperties;
            }

            const wrapperWidth = wrapper.clientWidth;
            let scaleFactor = wrapperWidth / nextStageWidth;
            scaleFactor = Math.min(scaleFactor, 1);
            stage.style.transform = `scale(${scaleFactor})`;
            setPieceVars(nextVars);
        };

        measure();
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, [enabled]);

    return (
        <div id="textAnimateWrapper" ref={wrapperRef} className="text-animate-wrapper">
            {enabled ? (
                <span
                    id="textAnimate"
                    ref={stageRef}
                    className="text-animate"
                    style={stageWidth ? { width: `${stageWidth}px` } : undefined}
                >
                    <span ref={sourceLineRef} className="hero-measure hero-measure-source" aria-hidden="true">
                        {sourcePieces.map((piece) => (
                            <span
                                key={`source-${piece.id}`}
                                ref={(node) => {
                                    sourceRefs.current[piece.id] = node;
                                }}
                            >
                                {piece.text}
                            </span>
                        ))}
                    </span>
                    <span ref={targetLineRef} className="hero-measure hero-measure-target" aria-hidden="true">
                        {targetPieces.map((piece) => (
                            <span
                                key={`target-${piece.id}`}
                                ref={(node) => {
                                    targetRefs.current[piece.id] = node;
                                }}
                            >
                                {piece.text}
                            </span>
                        ))}
                    </span>
                    {sourcePieces.map((piece) => (
                        <span
                            key={piece.id}
                            className={piece.art ? "art-piece" : piece.targetId ? "letter-piece" : "word-piece"}
                            style={pieceVars[piece.id]}
                        >
                            {piece.text}
                        </span>
                    ))}
                </span>
            ) : (
                <span className="text-animate text-animate-static">didri.art</span>
            )}
        </div>
    );
}

function PageEffects({ language }: { language: Language }) {
    const location = useLocation();
    const path = canonicalPath(location.pathname);
    useLayoutEffect(() => {
        const page = pages[path];
        const story = paidStories.find(item => "/" + item.slug + "/" === path);
        const title = story?.[language].title ?? page?.title ?? "Page not found";
        const description = story?.[language].deck ?? page?.description ?? "";
        document.documentElement.lang = path.startsWith("/de/") ? "de" : language === "ch" && (story || path === "/") ? "zh-Hans" : "en";
        document.title = title + " | didri.art";
        function tag(selector: string, type: "meta" | "link", attributes: Record<string, string>) {
            const node = document.head.querySelector(selector) ?? document.createElement(type);
            for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
            if (!node.isConnected) document.head.appendChild(node);
        }
        tag('meta[name="description"]', "meta", { name: "description", content: description });
        tag('link[rel="canonical"]', "link", { rel: "canonical", href: origin + path });
        for (const [property, content] of Object.entries({ "og:title": document.title, "og:description": description, "og:url": origin + path })) {
            tag('meta[property="' + property + '"]', "meta", { property, content });
        }
        document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach(node => node.remove());
        const travelPath = path.replace(/^\/de\//, "/");
        if (travelPath.startsWith("/travel") && page) {
            for (const lang of ["en", "de"]) {
                const href = origin + (lang === "de" ? "/de" : "") + travelPath;
                tag('link[hreflang="' + lang + '"]', "link", { rel: "alternate", hreflang: lang, href });
            }
        }
        if (page) document.head.querySelector('meta[name="robots"]')?.remove();
        else tag('meta[name="robots"]', "meta", { name: "robots", content: "noindex" });
    }, [path, language]);

    useLayoutEffect(() => {
        const target = location.state?.scrollTo || location.hash.slice(1);
        if (target) document.getElementById(target)?.scrollIntoView({ block: "start" });
        else scrollToPageTop();
    }, [location]);
    return null;
}

function SiteNav({ language, setLanguage }: { language: Language; setLanguage: (lang: Language) => void }) {
    const navigate = useNavigate();
    const location = useLocation();
    const copy = translations[language];

    const goToSection = (sectionId: string) => {
        if (location.pathname !== "/" && sectionId !== "contact") {
            navigate("/", { state: { scrollTo: sectionId } });
            return;
        }
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <header className="site-nav" lang={language === "ch" ? "zh-Hans" : "en"}>
            <div className="site-nav-inner">
                <button type="button" className="brand brand-button" onClick={() => goToSection("hero")}>didri.art</button>
                <nav className="nav-links">
                    <button type="button" onClick={() => goToSection("hero")}>{copy.home}</button>
                    <button type="button" onClick={() => goToSection("portfolio")}>{copy.portfolio}</button>
                    <button type="button" onClick={() => goToSection("news")}>{copy.blogPost}</button>
                    <button type="button" onClick={() => goToSection("contact")}>{copy.contact}</button>
                    <label className="language-switch">
                        <span>{copy.language}</span>
                        <select value={language} onChange={(event) => setLanguage(event.target.value as Language)}>
                            <option value="en">{copy.english}</option>
                            <option value="ch">{copy.chinese}</option>
                        </select>
                    </label>
                </nav>
            </div>
        </header>
    );
}

function Layout({
    children,
    language,
    setLanguage,
    isDarkMode,
    setIsDarkMode
}: {
    children: React.ReactNode;
    language: Language;
    setLanguage: (lang: Language) => void;
    isDarkMode: boolean;
    setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}) {
    return (
        <div className="app-shell">
            <SiteNav language={language} setLanguage={setLanguage} />
            {children}
            <Footerdemo isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
        </div>
    );
}

function HomePage({
    language,
    setLanguage,
    isDarkMode,
    setIsDarkMode
}: {
    language: Language;
    setLanguage: (lang: Language) => void;
    isDarkMode: boolean;
    setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}) {
    const copy = translations[language];
    const light = useStudy("licht");
    const [heroMotionEnabled, setHeroMotionEnabled] = useState(() => !reducedMotion());
    const heroVideoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = heroVideoRef.current;
        if (!video) {
            return;
        }

        if (heroMotionEnabled) {
            void video.play().catch(() => undefined);
            return;
        }

        const freezeVideo = () => {
            video.pause();
            try {
                video.currentTime = Math.min(0.05, video.duration || 0.05);
            } catch {
                // Keep the first visible frame if seeking is temporarily blocked.
            }
        };

        if (video.readyState >= 2) {
            freezeVideo();
            return;
        }

        video.addEventListener("loadeddata", freezeVideo, { once: true });
        return () => video.removeEventListener("loadeddata", freezeVideo);
    }, [heroMotionEnabled, light.active]);

    return (
        <Layout language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode}>
            <section className="hero-section" id="hero">
                <HeroLight onRestart={() => setHeroMotionEnabled(true)} choice={light} playing={heroMotionEnabled} language={language} />
                {!light.active && <>
                    <video
                        ref={heroVideoRef}
                        className="hero-video"
                        src={heroVideo}
                        autoPlay={heroMotionEnabled}
                        muted
                        loop={heroMotionEnabled}
                        playsInline
                        preload="metadata"
                    />
                    <div className="hero-overlay" />
                </>}
                <div className="hero-motion-toggle" role="group" aria-label={copy.heroMotionLabel}>
                    <span className="hero-motion-label">{copy.heroMotionLabel}</span>
                    <button
                        type="button"
                        className={`hero-motion-button ${heroMotionEnabled ? "is-enabled" : ""}`}
                        aria-label={copy.heroMotionLabel}
                        aria-pressed={heroMotionEnabled}
                        onClick={() => setHeroMotionEnabled((current) => !current)}
                    >
                        <span className="hero-motion-track" aria-hidden="true">
                            <span className="hero-motion-thumb" />
                        </span>
                        <span>{heroMotionEnabled ? copy.heroMotionOn : copy.heroMotionOff}</span>
                    </button>
                </div>
                <div className="hero-copy container">
                    {!light.active && <AnimatedHeroWordmark enabled={heroMotionEnabled} />}
                    <p className="hero-subtitle">{language === "ch" ? "我是 Christoph，一名生物医学数据科学家和艺术家。" : "I’m Christoph, a biomedical data scientist and artist."}</p>
                </div>
            </section>

            <section className="content-section" id="about">
                <div className="container">
                    <div className="row align-items-center g-4">
                        <div className="col-lg-6">
                            <h1 className="h2">{copy.aboutHeader}</h1>
                            <p>{copy.aboutTextOne}</p>
                            <p>{copy.aboutTextTwo}</p>
                            <p>{copy.aboutTextThree}</p>
                        </div>
                        <div className="col-lg-6">
                            <img src={portraitImage} alt="Portrait" className="feature-image" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="content-section" id="portfolio">
                <div className="container">
                    <h2 className="section-title">{copy.portfolio}</h2>
                    <div className="row g-4">
                        {portfolioCards.map((card) => (
                            <div className="col-lg-4 col-md-6" key={card.title}>
                                <Link to={canonicalPath(card.route)} className="card-link">
                                    <article className="showcase-card">
                                        <img src={card.image} alt={card.title} className="uniform-card-image" />
                                        <div className="showcase-card-body">
                                            <h3>{card.title}</h3>
                                            <p>{card.subtitle}</p>
                                        </div>
                                    </article>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <ImageAutoSlider />

            <section className="content-section" id="news">
                <div className="container">
                    <h2 className="section-title">{copy.blogPost}</h2>
                    <div className="row g-4">
                        {blogPosts(language).map((post) => (
                            <div className="col-lg-6" key={post.title}>
                                <Link to={canonicalPath(post.route)} className="card-link">
                                    <article className="showcase-card">
                                        <img src={post.image} alt={post.title} className="uniform-card-image" />
                                        <div className="post-category">{post.category}</div>
                                        <div className="showcase-card-body">
                                            {post.premium && <span className="premium-label">{language === "ch" ? "付费文章 · 免费试读" : "Premium · Free preview"}</span>}
                                            <h3>{post.title}</h3>
                                            {post.meta ? <p>{post.meta}</p> : null}
                                        </div>
                                    </article>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
}

function ArticleHero({ title, image, dateLabel, className = "" }: { title: string; image: string; dateLabel?: string; className?: string }) {
    return (
        <section className={`article-hero ${className}`}>
            <img src={image} alt={title} className="article-hero-image" />
            <div className="article-hero-overlay" />
            <div className="article-hero-copy container">
                <h1>{title}</h1>
                {dateLabel ? <p>{dateLabel}</p> : null}
            </div>
        </section>
    );
}

function VideoBlock({ src, label, poster }: { src: string; label: string; poster?: string }) {
    return (
        <div className="media-block">
            <video src={src} poster={poster} controls playsInline preload={poster ? "none" : "metadata"} aria-label={label} className="article-video" />
            <p>{label}</p>
        </div>
    );
}

export type ArticleContentBlock =
    | { type: "x-post"; id: string; href: string; caption: string }
    | { type: "youtube"; id: string; title: string; caption: string }
    | { type: "instagram-reels"; reels: Reel[] }
    | { type: "linked-paragraph"; parts: Array<string | { text: string; href: string }> }
    | { type: "references"; entries: Array<{ author: string; year: string; title: string; publication: string; href: string }> }
    | { type: "heading"; text: string }
    | string
    | {
        type: "image";
        src: string;
        alt: string;
        caption?: string;
        compact?: boolean;
    }
    | {
        type: "image-grid";
        images: Array<{
            src: string;
            alt: string;
            caption?: string;
        }>;
    }
    | {
        type: "video";
        src: string;
        poster?: string;
        label: string;
    }
    | {
        type: "link";
        href: string;
        label: string;
    }
    | {
        type: "embed-link";
        href: string;
        label: string;
        image: string;
        title: string;
        description: string;
    };

function ArticleImageBlock({ src, alt, caption, compact }: { src: string; alt: string; caption?: string; compact?: boolean }) {
    return (
        <figure className={`media-block ${compact ? "media-block-compact" : ""}`}>
            <img src={src} alt={alt} className="article-inline-image" loading="lazy" />
            {caption ? <figcaption>{caption}</figcaption> : null}
        </figure>
    );
}

function ArticleImageGrid({ images }: { images: Array<{ src: string; alt: string; caption?: string }> }) {
    return (
        <div className="article-image-grid">
            {images.map((image) => (
                <ArticleImageBlock
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    caption={image.caption}
                    compact
                />
            ))}
        </div>
    );
}

function ArticleExternalLink({ href, label }: { href: string; label: string }) {
    return (
        <p className="article-link-block">
            <a href={href} target="_blank" rel="noreferrer">
                {label}
            </a>
        </p>
    );
}

function ArticleEmbedLink({
    href,
    label,
    image,
    title,
    description
}: {
    href: string;
    label: string;
    image: string;
    title: string;
    description: string;
}) {
    return (
        <a href={href} target="_blank" rel="noreferrer" className="article-embed-link">
            <img src={image} alt={title} loading="lazy" />
            <span className="article-embed-link-copy">
                <span>{label}</span>
                <strong>{title}</strong>
                <small>{description}</small>
            </span>
        </a>
    );
}

const chinaTravelPart1Content: ArticleContentBlock[] = [
    "I travelled through China from 25 September to 7 October 2024. The idea was simple. I’d fly via Beijing to Qingdao to visit a friend for ten days. The preparations were surprisingly straightforward. At the time, German citizens could visit for up to 15 calendar days without a visa under certain conditions. I made sure my passport was valid for another six months. Check the current entry requirements before planning your own trip.",
    "The rest was fairly simple too. At the time, one euro bought about 7.4 renminbi. Having some cash was useful, but most payments went through Alipay or WeChat Pay. Credit cards were much less common than in Europe. It helped to get familiar with those apps before travelling. I also prepared a VPN before leaving, as services such as Google, WhatsApp, Instagram and YouTube were difficult to access. WeChat was essential for staying in touch and for many everyday tasks.",
    "Even the approach to the airport was fascinating. From the air, the architecture and urban planning looked different from what I knew in many Western cities. Everything seemed bigger, denser and more deliberately planned. I also noticed the sheer number of wind turbines. They challenged the image of China as a place defined by pollution that I had so often encountered back home.",
    {
        type: "image-grid",
        images: [
            { src: chinaAnflugImage, alt: "Dense urban development seen from the plane on approach to China", caption: "The scale and patterns of the city from above." },
            { src: chinaWindImage, alt: "Wind turbines seen from the plane", caption: "A view that challenged some familiar stereotypes." }
        ]
    },
    "It was late in the evening when I reached my accommodation in Qingdao. Before I could recover from the flight, my friend and I headed straight to a birthday party. I badly needed sleep afterwards, but it was hard to imagine a more immediate welcome.",
    "We spent the next two days exploring Qingdao on foot, stopping at cafés and taking in the coast and the skyline. It’s a busy, modern city with visible traces of its history as a German colony during the German Empire. You can see them in the churches, some of the buildings and the city’s famous beer culture. That mix of Chinese city life and European influences made Qingdao memorable for me.",
    { type: "image", src: qingdaoCafeImage, alt: "A café in Qingdao", caption: "A glimpse of everyday life in a coastal city with traces of European influence." },
    "My favourite sight was the skyline from the beach in the evening. When the façades of the high-rises lit up together, the scene felt almost surreal, somewhere between science fiction and cyberpunk. I met a drone pilot from Beijing who was filming a sunset time-lapse with two DJI drones. We flew together for a while. I learned how important it is to check the local rules and find out exactly where you can fly.",
    { type: "image", src: qingdaoSkylineImage, alt: "Qingdao skyline at night", caption: "The evening skyline seen from the beach." },
    "People struck me as remarkably courteous and respectful during those first days. Translation apps made it easier to get around even where few people spoke English. I was still glad to know a few everyday phrases."
];

const chinaTravelPart2Content: ArticleContentBlock[] = [
    "On the third day we flew to Zhangjiajie to spend a few days in the National Forest Park and on Tianmen Mountain. The pace felt different from Qingdao almost immediately. There was less of the big city about it, and I noticed more of the rhythms of local life. The region was popular with Chinese holidaymakers too. With Golden Week approaching, we had to plan around the busiest days.",
    "We stopped for lunch at a place that reminded me of a workers’ canteen. The food was simple, quick and cost the equivalent of one or two euros. I loved moments like that. They gave me a better sense of daily life than many carefully arranged tourist stops.",
    { type: "image", src: zhangjiajieFoodImage, alt: "A simple lunch in Zhangjiajie", caption: "A quick, inexpensive lunch on the way to the park." },
    "Getting to our accommodation took several changes and a cable car ride. We were staying inside the park, which gave us a real advantage. We could avoid much of the morning rush and start the day at our own pace. In a place this popular, that made a huge difference.",
    "We met an international group of students from near Shanghai who were travelling during their semester break. We joined them for the next two days. Alongside the scenery, I especially remember our conversations about daily life, university and travel in China.",
    "Of course we went to see the rock formations often associated with Avatar Mountain. Even after seeing them in photographs, I was surprised by how the steep sandstone pillars seemed to float in the air. Filming them with my drone was one of the highlights of the trip.",
    {
        type: "embed-link",
        href: "https://www.instagram.com/p/DAzaxL0IDNG/",
        label: "Watch the drone clip on Instagram",
        image: zhangjiajieParkImage,
        title: "Famous Avatar Mountain drone clip",
        description: "Open the Instagram video in a new tab."
    },
    { type: "image", src: zhangjiajieWunschImage, alt: "Wish ribbons in Zhangjiajie National Forest Park", caption: "Ribbons along a path through the national park." },
    "The following day we headed to Tianmen Mountain. The views were extraordinary even though the weather was far from perfect. At times the fog made the landscape feel almost unreal. It’s hard to capture that sense of scale in photographs.",
    "Travelling through China made me appreciate the organisation behind the transport network. Public transport was usually inexpensive and efficient, particularly in the cities. For longer journeys, domestic flights and high-speed trains were practical options. Even the more conventional train we took later worked well. Having an address or key details written in Chinese often helped where English wasn’t widely spoken."
];

const chinaTravelPart3Content: ArticleContentBlock[] = [
    "After a few days in Zhangjiajie we set off for Chongqing in the afternoon, this time on a sleeper train. It was an ordinary train with families, commuters and other travellers sharing the journey. Watching people come and go gave me a sense of the size of the country and how much people travel within it.",
    { type: "image", src: chongqingTrainImage, alt: "Train to Chongqing", caption: "On the way to Chongqing by sleeper train." },
    "We went straight out for hot pot when we arrived that evening. Chongqing is famous for a particularly spicy version. Sitting around the pot, I understood how central food is to spending time together. The range of dishes was enormous, and the flavours were sometimes quite different from what I’d encountered in Europe. I learned to ask about the heat before ordering.",
    { type: "image", src: chongqingFoodImage, alt: "A snack in Chongqing", caption: "Sharing a meal in Chongqing." },
    "Architecturally, Chongqing was probably the most fascinating place I visited. Roads, stairs, bridges and high-rises overlap on the steep hillsides. At one spot I recognised from social media, I thought I was standing at street level. A few steps towards the edge revealed dozens of floors below me. That shift in perspective made the whole city feel improbable.",
    { type: "video", src: chongqingPanoramaVideo, label: "Panorama view over Chongqing." },
    { type: "image", src: chongqingBridgeImage, alt: "Bridge and intersecting levels of Chongqing", caption: "Bridges and streets overlap at different heights." },
    "Alongside hot pot we tried plenty of street food, which I remember fondly. A group of local computer science students also approached us for an interview as part of a survey of visitors.",
    { type: "image", src: chongqingLocalsImage, alt: "Meeting people in Chongqing", caption: "Conversations with people we met in Chongqing." },
    "One highlight was a café and restaurant on the edge of the city with a breathtaking view across the metropolis. Its scale was hard to take in. As the holiday period began, the crowds became so dense in places that we could barely move. I found it overwhelming at times.",
    { type: "image", src: chongqingRiverImage, alt: "Chongqing and the river seen from above", caption: "The river reveals the scale of the city and the shape of the hills." },
    "Overall, I felt very safe travelling in China. I stayed alert in big cities, but I felt less on edge than in some European cities. I was also aware that certain rules were taken more seriously than I was used to, and that political and social sensitivities called for respect. People generally treated one another courteously.",
    "After three days in Chongqing we flew back to Qingdao. I spent the last few days at a slower pace before returning to Germany via Beijing. What stayed with me was how different the three stops had been. Qingdao gave us a modern coastal city, Zhangjiajie an extraordinary landscape, and Chongqing an almost overwhelming concentration of urban life.",
    "The scale, speed and density of those cities made me think about how rapidly China had changed over the previous two decades. Industrialisation, investment in infrastructure, exports, urbanisation and long-term economic planning can sound abstract. On this trip I could see their effects in transport, digital payments and the way cities were growing. Whether China will eventually overtake the United States as the leading global power is an open question. That’s a subject for another chapter."
];

const deTravelPart1Content: ArticleContentBlock[] = [
    "Vom 25. September bis 7. Oktober 2024 war ich in China unterwegs. Der ursprüngliche Anlass der Reise war eigentlich ganz einfach: Ich bin über Peking nach Qingdao geflogen, um dort einen Freund für zehn Tage zu besuchen. Schon die Vorbereitung war überraschend unkompliziert. Für deutsche Staatsangehörige war damals bei einem Aufenthalt von bis zu 15 Kalendertagen unter bestimmten Bedingungen keine klassische Visumsbeantragung nötig. Trotzdem sollte man so etwas immer vorab noch einmal prüfen. Wichtig war vor allem, dass der Reisepass noch mindestens sechs Monate gültig ist.",
    "Auch sonst war die Vorbereitung überschaubar. Die Landeswährung ist der Renminbi (RMB), und umgerechnet entsprach 1 Euro zu der Zeit etwa 7,4 RMB. Bargeld dabeizuhaben ist zwar nicht verkehrt, aber in der Praxis läuft in China fast alles digital. Bezahlt wird vielerorts über Alipay oder WeChat Pay, während klassische Kreditkarten deutlich weniger verbreitet sind als man es aus Europa kennt. Gerade als Reisender lohnt es sich deshalb, sich vorab mit den digitalen Zahlungsmöglichkeiten zu beschäftigen. Ebenfalls sinnvoll: ein VPN vor der Reise installieren, da viele westliche Dienste wie Google, WhatsApp, Instagram oder YouTube in China nicht ohne Weiteres funktionieren. Für Kommunikation und viele Alltagsfunktionen ist WeChat dort ohnehin fast unverzichtbar.",
    "Schon der Anflug war spannend. Was mir direkt auffiel, war die ganz andere Art von Architektur und Stadtplanung. Vieles wirkte großflächiger, dichter und gleichzeitig stärker durchgeplant, als ich es aus vielen westlichen Städten kenne. Außerdem sind mir die vielen Windräder aufgefallen - ein Bild, das so gar nicht zu dem im Westen oft verbreiteten Klischee vom ausschließlich schmutzigen China passen wollte.",
    {
        type: "image-grid",
        images: [
            { src: chinaAnflugImage, alt: "Anflug auf China mit dichter Stadtstruktur", caption: "Dichte, Maßstab und andere Stadtmuster aus der Luft." },
            { src: chinaWindImage, alt: "Windräder beim Anflug auf China", caption: "Windräder als sichtbarer Kontrast zu verbreiteten China-Klischees." }
        ]
    },
    "In Qingdao kam ich spät am Abend an meiner Unterkunft an. Wirklich Zeit, um mich vom langen Flug zu erholen, blieb aber erst einmal nicht: Noch am selben Abend ging es mit meinem Freund zum Geburtstag eines Bekannten. Danach war Schlaf wegen des Jetlags zwar dringend nötig, aber der Einstieg in die Reise hätte kaum direkter sein können.",
    "Die nächsten zwei Tage verbrachten wir in Qingdao selbst - mit Stadtbummel, Cafés, Küste und Skyline. Qingdao ist ziemlich interessant. Die Stadt wirkt modern und lebendig, gleichzeitig gibt es noch sichtbare Spuren ihrer Vergangenheit als deutsche Kolonie zur Zeit des Kaiserreichs. Das erkennt man an manchen Kirchen, Gebäuden und nicht zuletzt an der bekannten Bierkultur der Stadt. Dieser Kontrast aus chinesischer Großstadt und europäischen Einflüssen macht Qingdao besonders.",
    { type: "image", src: qingdaoCafeImage, alt: "Café in Qingdao", caption: "Qingdao zwischen Küstenstadt, Alltag und europäisch geprägten Spuren." },
    "Am meisten beeindruckt hat mich aber die Strand-Skyline am Abend. Wenn die miteinander verbundenen Fassaden der Hochhäuser in synchronisierten Lichtinstallationen aufleuchten, entsteht eine fast surreale Atmosphäre - irgendwo zwischen futuristisch und leicht cyberpunkig. Dort habe ich auch einen Drohnenpiloten aus Peking getroffen, der mit seinen zwei DJI-Drohnen Zeitrafferaufnahmen vom Sonnenuntergang gemacht hat. Wir sind dann eine Weile gemeinsam geflogen. Generell ist das Drohnenfliegen in China nicht grundsätzlich unmöglich, aber man sollte sich vorher gut informieren, wo es erlaubt ist und wo nicht. Wenn man sich daran hält, gibt es in der Regel keine Probleme.",
    { type: "image", src: qingdaoSkylineImage, alt: "Nächtliche Skyline von Qingdao", caption: "Die Strand-Skyline von Qingdao am Abend." },
    "Was mir in diesen ersten Tagen ebenfalls positiv aufgefallen ist: Die Menschen habe ich insgesamt als sehr höflich und respektvoll erlebt. Auch wenn Englisch nicht überall verbreitet ist, funktioniert vieles mit Übersetzungs-Apps erstaunlich gut. Aber dennoch lohnt es sich ein paar Standardbegriffe parat zu haben."
];

const deTravelPart2Content: ArticleContentBlock[] = [
    "Am dritten Tag ging es schon weiter: mit dem Flugzeug nach Zhangjiajie, wo wir die nächsten Tage im National Forest Park und am Tianmen Mountain verbringen wollten. Schon dort merkte man, dass sich die Atmosphäre deutlich von Qingdao unterschied. Alles wirkte weniger großstädtisch, bodenständiger und stärker vom Alltag der lokalen Bevölkerung geprägt. Gleichzeitig war die Region auch bei chinesischen Urlaubern sehr beliebt, und da die Golden Week kurz bevorstand, mussten wir schon ein wenig darauf achten, nicht mitten in die Hauptreisezeit hineinzurutschen.",
    "Unterwegs haben wir uns ein Mittagessen geholt, das fast wie aus einer Arbeiterkantine wirkte - einfach, schnell und für umgerechnet ein bis zwei Euro erstaunlich günstig. Solche Momente fand ich besonders spannend, weil man dabei einen viel direkteren Eindruck vom Alltag bekommt als in touristisch komplett durchinszenierten Orten.",
    { type: "image", src: zhangjiajieFoodImage, alt: "Einfaches Essen in Zhangjiajie", caption: "Ein schneller, günstiger und sehr direkter Eindruck vom Alltag vor Ort." },
    "Die Weiterfahrt zur Unterkunft war ebenfalls besonders: Man kam nur über mehrere Stationen und mit der Seilbahn dorthin. Unsere Unterkunft lag direkt im Park, was ein echter Vorteil war. Dadurch konnten wir viele der großen Touristenströme umgehen und morgens deutlich entspannter in den Tag starten. Gerade in beliebten chinesischen Naturregionen kann das einen riesigen Unterschied machen.",
    "Im Park trafen wir außerdem auf eine internationale Gruppe von Studierenden aus der Nähe von Shanghai, die ihre semesterfreie Zeit zum Reisen nutzten. Mit ihnen haben wir uns zusammengeschlossen und in den nächsten zwei Tagen gemeinsam den Park erkundet. Das hat die Reise noch einmal deutlich interessanter gemacht, weil wir so nicht nur die Landschaft gesehen, sondern auch viele Gespräche über Alltag, Studium und Reisen in China geführt haben.",
    "Natürlich sind wir auch zu den berühmten Felsformationen gegangen, die viele mit dem Avatar Mountain verbinden. Auch wenn man die Bilder vorher kennt, wirken diese steilen, fast schwebend aussehenden Sandsteinsäulen in echt noch einmal ganz anders. Ich habe dort auch eine Drohnenaufnahme gemacht, was für mich eines der Highlights des gesamten Trips war.",
    {
        type: "embed-link",
        href: "https://www.instagram.com/p/DAzaxL0IDNG/",
        label: "Drohnenvideo auf Instagram ansehen",
        image: zhangjiajieParkImage,
        title: "Drohnenflug über den Avatar Mountain",
        description: "Das Video öffnet sich in einem neuen Tab."
    },
    { type: "image", src: zhangjiajieWunschImage, alt: "Wunschbänder im Zhangjiajie National Forest Park", caption: "Zhangjiajie: Landschaft, Ritual und touristische Wege im Nationalpark." },
    "Am nächsten Tag ging es weiter zum Tianmen Mountain. Die Aussicht dort war extrem beeindruckend, auch wenn das Wetter leider nicht perfekt mitgespielt hat und zeitweise ziemlich viel Nebel hing. Trotzdem hatte der Ort gerade dadurch fast etwas Unwirkliches. China hat in solchen Landschaften eine Größe und Dramatik, die sich auf Fotos nur schwer vollständig einfangen lässt.",
    "Gerade auf Reisen durch China merkt man schnell, wie wichtig gute Organisation im Hintergrund ist. Der öffentliche Verkehr ist meist günstig und effizient, vor allem in Städten. Für längere Strecken sind Inlandsflüge und Schnellzüge oft die beste Wahl. Ich selbst bin zwar später nicht mit einem der ganz modernen Hochgeschwindigkeitszüge gefahren, aber selbst jenseits dieser Prestigeverbindungen funktioniert das Reisen erstaunlich gut. Man sollte nur wissen, dass Englisch nicht überall selbstverständlich ist. Eine Adresse oder wichtige Infos auf Chinesisch dabei zu haben, ist deshalb oft hilfreich."
];

const deTravelPart3Content: ArticleContentBlock[] = [
    "Nach den Tagen in Zhangjiajie ging es am Nachmittag weiter zur nächsten Station: Chongqing. Dafür nahmen wir den Zug, diesmal mit Schlafabteilen. Es war nicht einer der ultramodernen Züge, für die China oft bekannt ist, aber gerade deshalb war die Fahrt interessant. Man bekommt viel mehr vom Reisealltag der Menschen mit, sieht Familien, Pendler, Gruppenreisende und bekommt ein Gespür dafür, wie groß und mobil das Land ist.",
    { type: "image", src: chongqingTrainImage, alt: "Zugfahrt nach Chongqing", caption: "Mit dem Zug weiter Richtung Chongqing." },
    "Als wir am Abend ankamen, gingen wir direkt essen - in Chongqing natürlich fast schon obligatorisch: Hot Pot. Die Stadt ist berühmt für ihre besonders scharfe Variante, und man merkt schnell, dass Essen hier nicht einfach nur Nahrungsaufnahme ist, sondern ein sozialer Mittelpunkt. Generell ist chinesisches Essen unglaublich vielfältig, aber eben nicht immer an westliche Geschmäcker angepasst. Gerade das macht den Reiz aus. Man sollte nur bei Schärfe lieber vorher einmal nachfragen.",
    { type: "image", src: chongqingFoodImage, alt: "Imbiss in Chongqing", caption: "Essen als sozialer Mittelpunkt in Chongqing." },
    "Chongqing selbst war für mich architektonisch wahrscheinlich der faszinierendste Ort der Reise. Die Stadt liegt in einer bergigen Landschaft, und genau das prägt auch ihre Bauweise. Es gibt Ebenen, Brücken, Hochhäuser, Straßen und Treppen, die sich auf eine Art überlagern, die man aus Europa so kaum kennt. Besonders bekannt ist ein Ort, den man auch oft in sozialen Medien sieht: Man meint zunächst, ebenerdig zu stehen, läuft dann aber bis an den Rand - und merkt plötzlich, dass es noch unzählige Stockwerke nach unten geht. Dieses Spiel mit Höhe, Perspektive und Dichte macht Chongqing fast unwirklich.",
    { type: "video", src: chongqingPanoramaVideo, label: "Panoramablick auf Chongqing." },
    { type: "image", src: chongqingBridgeImage, alt: "Brücke und urbane Ebenen in Chongqing", caption: "Chongqing: Brücken, Ebenen und urbane Tiefe." },
    "Neben Hot Pot haben wir auch einiges an Streetfood probiert, was ich insgesamt positiv in Erinnerung habe. Spannend war auch, dass wir dort von lokalen Informatikstudierenden angesprochen und interviewt wurden, die Touristen befragten.",
    { type: "image", src: chongqingLocalsImage, alt: "Lokale Begegnung in Chongqing", caption: "Begegnungen und Gespräche in Chongqing." },
    "Ein weiteres Highlight war ein Café beziehungsweise eine Bar mit Restaurant am Rand der Stadt, von wo aus wir einen atemberaubenden Blick über diese riesige Metropole hatten. Chongqing gilt nicht ohne Grund als eine der größten Städte der Welt. Gerade während der beginnenden Urlaubszeit war dort zeitweise allerdings so viel los, dass man sich nur noch langsam durch die Menschenmengen bewegen konnte. Für westliche Touristen kann das stellenweise schon ziemlich überwältigend sein.",
    { type: "image", src: chongqingRiverImage, alt: "Blick über Chongqing und den Fluss", caption: "Blick über Chongqing: Maßstab, Dichte und Topografie." },
    "Trotzdem habe ich China insgesamt als sehr sicheres Reiseland erlebt. Natürlich sollte man in großen Städten immer aufmerksam bleiben, aber ich hatte deutlich weniger das Gefühl permanenter Unsicherheit als in manchen europäischen Großstädten. Gleichzeitig merkt man schnell, dass bestimmte Regeln ernster genommen werden als anderswo. Dazu gehört auch, sich politisch oder gesellschaftlich respektvoll zu verhalten. Generell habe ich den Umgang der Menschen untereinander als höflich erlebt.",
    "Nach drei Tagen in Chongqing flogen wir wieder zurück nach Qingdao. Dort verbrachte ich die letzten Tage etwas ruhiger, bevor es schließlich von Qingdao über Peking zurück nach Deutschland ging. Rückblickend war die Reise für mich vor allem deshalb so spannend, weil sie viele verschiedene Seiten Chinas gezeigt hat: die moderne Küstenstadt Qingdao, die dramatische Natur rund um Zhangjiajie und die fast überwältigende urbane Wucht von Chongqing.",
    "Gerade diese enorme Größe, Geschwindigkeit und Dichte haben bei mir auch noch einmal einen anderen Gedanken angestoßen: Wenn man heute durch chinesische Städte reist, bekommt man zumindest eine Ahnung davon, wie dynamisch sich das Land in den letzten zwei Jahrzehnten entwickelt hat. Der wirtschaftliche Aufstieg Chinas wurde vor allem durch massive Industrialisierung, hohe Investitionen in Infrastruktur, starke Exportorientierung, rasante Urbanisierung und eine langfristiger angelegte staatliche Entwicklungsstrategie getragen. Gleichzeitig zeigt sich der Wandel heute nicht nur in klassischen Kennzahlen, sondern ganz konkret im Alltag - in Verkehrsnetzen, digitaler Bezahlkultur, Stadtentwicklung und technologischem Anspruch. Ob China die USA als führende Hegemonialmacht tatsächlich in den nächsten Jahrzehnten ablösen wird, bleibt offen, aber das Potenzial dafür ist aus heutiger Sicht zumindest klar erkennbar. Das wäre allerdings ein eigenes Kapitel und würde hier den Rahmen sprengen."
];

function TextArticlePage({
    title,
    image,
    heroClassName,
    dateLabel,
    paragraphs,
    subscriptionSlug,
    content,
    next,
    language,
    setLanguage,
    isDarkMode,
    setIsDarkMode
}: {
    title: string;
    image: string;
    heroClassName?: string;
    dateLabel?: string;
    paragraphs: string[];
    subscriptionSlug?: string;
    content?: ArticleContentBlock[];
    next?: { label: string; route: string };
    language: Language;
    setLanguage: (lang: Language) => void;
    isDarkMode: boolean;
    setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}) {
    const pathname = canonicalPath(useLocation().pathname);
    const german = pathname.startsWith("/de/");
    const travel = pathname.startsWith("/travel") || german;
    const study = pathname === "/travel/" ? "atlas" : pathname === "/diffusion/" ? "muster" : null;

    return (
        <Layout language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode}>
            <ArticleHero title={title} image={image} dateLabel={dateLabel} className={heroClassName} />
            <section className="content-section">
                <div className="container article-container">
                    {language === "ch" && !subscriptionSlug && !german && <p lang="zh-Hans">本文为英文原文。</p>}
                    {travel && <p className="travel-language"><Link to={german ? pathname.slice(3) : "/de" + pathname} lang={german ? "en" : "de"}>
                        {german ? "Read in English" : "Deutsches Original lesen"}
                    </Link></p>}
                    {subscriptionSlug === "reading-a-generated-image" && <figure className="preview-study"><img src={image} alt={language === "ch" ? "宇航员骑着马，背景是月球" : "An astronaut on horseback, with the moon behind them and the horse’s shadow in the foreground"} /></figure>}
                    {(content ?? paragraphs).map((block, index) => {
                        if (typeof block === "string") {
                            if (index === 0 && study) {
                                return <React.Fragment key={study}>
                                    <p>{block}</p>
                                    <ArticleStudy id={study} language={language} />
                                </React.Fragment>;
                            }
                            return <p key={`${block.slice(0, 40)}-${index}`}>{block}</p>;
                        }

                        if (block.type === "references") {
                            return (
                                <section className="article-references" aria-label="References" key={`references-${index}`}>
                                    <h2>References</h2>
                                    <ol>
                                        {block.entries.map((entry) => (
                                            <li key={entry.href}>
                                                {entry.author} ({entry.year}). <a href={entry.href} target="_blank" rel="noreferrer"><cite>{entry.title}</cite></a>. <span>{entry.publication.replace(/\.$/, "")}.</span>
                                            </li>
                                        ))}
                                    </ol>
                                </section>
                            );
                        }

                        if (block.type === "youtube") {
                            return <YouTubeVideo key={block.id} id={block.id} title={block.title} caption={block.caption} />;
                        }

                        if (block.type === "x-post") {
                            return <XPost key={block.id} id={block.id} href={block.href} caption={block.caption} />;
                        }

                        if (block.type === "heading") {
                            return <h2 key={`heading-${index}`}>{block.text}</h2>;
                        }

                        if (block.type === "image-grid") {
                            return <ArticleImageGrid key={`image-grid-${index}`} images={block.images} />;
                        }

                        if (block.type === "video") {
                            return <VideoBlock key={`${block.src}-${index}`} src={block.src} label={block.label} poster={block.poster} />;
                        }

                        if (block.type === "instagram-reels") {
                            return <div key={index} className="article-reels">{block.reels.map(reel => <InstagramReel key={reel.id} reel={reel} />)}</div>;
                        }

                        if (block.type === "linked-paragraph") {
                            return <p key={index} className="article-inline-links">{block.parts.map(part => typeof part === "string" ? part : <a key={part.href} href={part.href} target="_blank" rel="noreferrer">{part.text}</a>)}</p>;
                        }

                        if (block.type === "link") {
                            return <ArticleExternalLink key={`${block.href}-${index}`} href={block.href} label={block.label} />;
                        }

                        if (block.type === "embed-link") {
                            return (
                                <ArticleEmbedLink
                                    key={`${block.href}-${index}`}
                                    href={block.href}
                                    label={block.label}
                                    image={block.image}
                                    title={block.title}
                                    description={block.description}
                                />
                            );
                        }

                        return (
                            <ArticleImageBlock
                                key={`${block.src}-${index}`}
                                src={block.src}
                                alt={block.alt}
                                caption={block.caption}
                                compact={block.compact}
                            />
                        );
                    })}
                    {subscriptionSlug && <SubscriptionOffer slug={subscriptionSlug} language={language} />}
                </div>
            </section>
            {next ? (
                <section className="content-section pt-0">
                    <div className="container next-link-block">
                        <span>{german ? "Nächster Artikel" : language === "ch" ? "下一篇" : "Next article"}</span>
                        <NavLink to={canonicalPath(next.route)}>
                            {next.label}
                        </NavLink>
                    </div>
                </section>
            ) : null}
        </Layout>
    );
}

function SpeedpaintingPage({
    language,
    setLanguage,
    isDarkMode,
    setIsDarkMode
}: {
    language: Language;
    setLanguage: (lang: Language) => void;
    isDarkMode: boolean;
    setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}) {
    return (
        <TextArticlePage title="Speedpainting Videos" image={speedpaintingImage} heroClassName="speedpainting-hero" dateLabel="March 4, 2025 · Updated December 12, 2026"
            paragraphs={[]} content={speedpaintingContent} next={{ label: "Beyond Average Taste", route: "/beyond-average-taste" }}
            language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
    );
}

function AiArtPage({
    language,
    setLanguage,
    isDarkMode,
    setIsDarkMode
}: {
    language: Language;
    setLanguage: (lang: Language) => void;
    isDarkMode: boolean;
    setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}) {
    return (
        <Layout language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode}>
            <ArticleHero title="AI Art" image={aiArtImage} dateLabel="August 24, 2022 · Expanded December 10, 2026" />
            <section className="content-section">
                <div className="container article-container wide">
                    {language === "ch" && <p lang="zh-Hans">本文为英文原文。</p>}
                    <AiArtArticle>
                        <h3>Moving-image studies</h3>
                        <VideoBlock src={diffusionVideo} label="A diffusion study from this site's video archive: transformation, texture and temporal flow." />
                        <p>In my first four-second Gen-2 clip, I caught a glimpse of two figures in the swirling colour. For the new film, I wanted to decide how long their hands would touch. With <a href="https://openai.com/index/introducing-gpt-6-3-astra/" target="_blank" rel="noreferrer">GPT-6.3 Astra</a>, I can use the motion of the eight-second study above to guide a 3D particle simulation. I kept the original gold and red-orange and softened the outlines until the faces began to dissolve while the hands still held on.</p>
                        <VideoBlock src={goldStudy} poster={goldPoster} label="Gold and Red-Orange · 24 seconds. Two figures take shape in a glass, hold hands and drift apart." />
                    </AiArtArticle>
                </div>
            </section>
        </Layout>
    );
}

function AppRoutes({
    language,
    setLanguage,
    isDarkMode,
    setIsDarkMode
}: {
    language: Language;
    setLanguage: (lang: Language) => void;
    isDarkMode: boolean;
    setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}) {
    return (
        <>
            <PageEffects language={language} />
            <Routes>
                {infoPaths.map(path => <Route key={path} path={path} element={
                    <Layout {...{ language, setLanguage, isDarkMode, setIsDarkMode }}><SiteInfo path={path} /></Layout>
                } />)}
                <Route path="/gallery/ai-art" element={
                    <Layout {...{ language, setLanguage, isDarkMode, setIsDarkMode }}>
                        <main className="container content-section article-container wide site-info">
                            <h1>AI art gallery</h1>
                            <AiArtGallerySection />
                            <VideoBlock src={goldStudy} poster={goldPoster} label="Gold and Red-Orange · 24 seconds" />
                            <Link to="/ai-art/">Read the history of AI art →</Link>
                        </main>
                    </Layout>
                } />
                <Route path="/gallery/speedpainting" element={
                    <TextArticlePage {...{ language, setLanguage, isDarkMode, setIsDarkMode }}
                        title="Speedpainting gallery" image={speedpaintingImage} heroClassName="speedpainting-hero"
                        dateLabel="Studio recordings and Paints-UNDO experiments" paragraphs={[]}
                        content={speedpaintingContent.filter(block => typeof block !== "string" &&
                            (block.type === "video" || (block.type === "youtube" && block.caption.startsWith("My Photoshop"))))}
                        next={{ label: "From YouTube to Paints-UNDO", route: "/speedpainting" }} />
                } />
                {paidStories.map(story => (
                    <Route key={story.slug} path={"/" + story.slug} element={
                        <TextArticlePage {...{ language, setLanguage, isDarkMode, setIsDarkMode }}
                            title={story[language].title} image={story.cover} dateLabel={story[language].deck}
                            paragraphs={story[language].preview} subscriptionSlug={story.slug}
                            next={{ label: "Beyond Average Taste", route: "/beyond-average-taste" }} />
                    } />
                ))}
                {paidStories.map(story => (
                    <Route key={story.slug} path={"/magazine/" + story.slug} element={<Navigate replace to={"/" + story.slug + "/"} />} />
                ))}
                <Route path="*" element={<Layout {...{ language, setLanguage, isDarkMode, setIsDarkMode }}>
                    <main className="container content-section"><h1>{language === "ch" ? "未找到文章" : "Article not found"}</h1>
                        <Link to="/">{language === "ch" ? "返回首页" : "Back to didri.art"}</Link></main>
                </Layout>} />
                <Route path="/" element={<HomePage language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} />
                <Route path="/speedpainting" element={<SpeedpaintingPage language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} />
                <Route path="/ai-art" element={<AiArtPage language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} />
                <Route path="/drone-videos" element={<TextArticlePage title="Drone Videos" image={droneCover} dateLabel="Aerial photography · Field notes" paragraphs={[]} content={droneContent} language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} />
                <Route path="/diffusion" element={<TextArticlePage language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} title="How Systems Evolve: A Dive into Diffusion Processes" image={diffusionImage} paragraphs={[]} content={diffusionContent} next={{ label: "Traveling through China: Experiences Part 1", route: "/travel" }} />} />
                <Route path="/de/travel" element={<TextArticlePage language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} title="Unterwegs in China · Qingdao" image={travelImage} dateLabel="25. September bis 7. Oktober 2024" paragraphs={[]} content={deTravelPart1Content} next={{ label: "Unterwegs in China · Zhangjiajie", route: "/de/travel-part-2" }} />} />
                <Route path="/de/travel-part-2" element={<TextArticlePage language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} title="Unterwegs in China · Zhangjiajie" image={zhangjiajieParkImage} dateLabel="Zhangjiajie, 2024" paragraphs={[]} content={deTravelPart2Content} next={{ label: "Unterwegs in China · Chongqing", route: "/de/travel-part-3" }} />} />
                <Route path="/de/travel-part-3" element={<TextArticlePage language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} title="Unterwegs in China · Chongqing" image={chongqingRiverImage} dateLabel="Chongqing, 2024" paragraphs={[]} content={deTravelPart3Content} next={{ label: "Traditionelle Kunst und KI-Kunst (Englisch)", route: "/traditional-art-vs-ai-art" }} />} />
                <Route path="/travel" element={<TextArticlePage language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} title="Travelling through China · Qingdao" image={travelImage} dateLabel="September 25 - October 7, 2024" paragraphs={[]} content={chinaTravelPart1Content} next={{ label: "Traveling through China: Experiences Part 2", route: "/travel-part-2" }} />} />
                <Route path="/travel-part-2" element={<TextArticlePage language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} title="Travelling through China · Zhangjiajie" image={zhangjiajieParkImage} dateLabel="Zhangjiajie, 2024" paragraphs={[]} content={chinaTravelPart2Content} next={{ label: "Traveling through China: Experiences Part 3", route: "/travel-part-3" }} />} />
                <Route path="/travel-part-3" element={<TextArticlePage language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} title="Travelling through China · Chongqing" image={chongqingRiverImage} dateLabel="Chongqing, 2024" paragraphs={[]} content={chinaTravelPart3Content} next={{ label: "traditional art vs AI art", route: "/traditional-art-vs-ai-art" }} />} />
                <Route path="/beyond-average-taste" element={<TextArticlePage language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} title="Beyond Average Taste" image={tasteHero} dateLabel="July 21, 2026 · AI, aesthetics & creative control" paragraphs={[]} content={tasteContent} next={{ label: "traditional art vs AI art", route: "/traditional-art-vs-ai-art" }} />} />
                <Route path="/traditional-art-vs-ai-art" element={<TextArticlePage language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} title="traditional art vs AI art" image={traditionalImage} paragraphs={["Traditional art and AI art are often framed as opposites, but the more useful comparison is between their constraints. Traditional media resist through the hand, the surface, and the material. AI systems relocate that resistance into prompting, curation, iteration, and post-processing.", "That means both can contain real authorship, but it becomes visible in different places. In one medium, labor is embedded in the stroke and the irreversible mark. In the other, it can be embedded in selection, sequencing, and refinement across generations.", "The argument is not that the media are identical. It is that legitimacy depends less on the tool itself and more on what kind of visual thinking, decision making, and responsibility the work actually shows."]} next={{ label: "FLUX.2 [klein] Tutorial", route: "/flux-2-klein-tutorial" }} />} />
                <Route path="/flux-2-klein-tutorial" element={<TextArticlePage language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} title="FLUX.2 [klein] Tutorial" image={fluxImage} dateLabel="January 2026" paragraphs={["This tutorial page is meant to document a repeatable setup for FLUX.2 [klein]: start with a narrow prompt target, stabilize composition early, and refine by selective reruns instead of endlessly appending descriptors.", "A practical workflow usually begins with a small number of strong visual anchors and a clear decision about what should remain stable between generations. Once the model begins producing useful structure, iteration becomes more about editing direction than about adding more words.", "The page can function as a living tutorial log: prompt fragments, settings, failed attempts, and the final images that emerge from the process."]} next={{ label: "Personalens", route: "/personalens" }} />} />
                <Route path="/personalens" element={<TextArticlePage language={language} setLanguage={setLanguage} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} title="Personalens" image={personalensImage} paragraphs={["Personalens can be read as a study of how identity is staged through images. A portrait, figure, or mask is never only descriptive. It also organizes distance: what is revealed, what is stylized, and what remains withheld.", "That makes this kind of work useful for thinking about self-presentation across media. The image is not just about a person. It is about the lens through which a person becomes legible and the way persona is assembled through visual choices.", "As an article, the page holds the reflective layer behind the work: references, artistic intent, and the balance between intimacy and construction."]} next={{ label: "Home", route: "/" }} />} />
            </Routes>
        </>
    );
}

export default function App() {
    const [language, setLanguage] = useState<Language>(() => {
        try { return localStorage.getItem("language") === "ch" ? "ch" : "en"; } catch { return "en"; }
    });
    const [isDarkMode, setIsDarkMode] = useState(() => {
        try { return localStorage.getItem("theme") === "dark"; } catch { return false; }
    });
    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDarkMode);
        try {
            if (language === "en") localStorage.removeItem("language");
            else localStorage.setItem("language", language);
            if (isDarkMode) localStorage.setItem("theme", "dark");
            else localStorage.removeItem("theme");
        } catch { /* Continue without persistent storage. */ }
    }, [language, isDarkMode]);

    return <Preferences><AppRoutes {...{ language, setLanguage, isDarkMode, setIsDarkMode }} /></Preferences>;
}
