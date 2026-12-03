import React, { useState } from "react";
import publication from "./substack.json";
import { publicationLinks } from "./substack-links";
import "./magazine.css";

type Language = "en" | "ch";
type Copy = { title: string; category: string; date: string; deck: string; preview: string[] };
type Story = {
    slug: string;
    cover: string;
    en: Copy;
    ch: Copy;
};

// Store only the public excerpt here. The remaining paragraphs belong in the paid Substack post.
export const paidStories: Story[] = [{
    slug: "reading-a-generated-image",
    cover: new URL("../images/image_slider/Astronaute_horse_brown.png", import.meta.url).href,
    en: {
        category: "Generative art",
        date: "November 24, 2026",
        title: "Reading a generated image",
        deck: "An astronaut, a horse and a second look at what makes a picture work.",
        preview: [
            "The horse has lifted one foreleg. The astronaut sits almost motionless. Behind them, a bright crescent cuts into the black sky. Even at thumbnail size, those three shapes tell most of the story.",
            "Cover the moon with your hand. The rider suddenly feels heavier, closer to the ground. Uncover it and the eye moves in a triangle, from the helmet to the crescent and down to the shadow of the hoof. That small experiment says more about the composition than a list of words in the prompt.",
            "There is a useful distinction here for anyone comparing two generated images: a picture can contain every object you asked for and still send your eye to the wrong place."
        ]
    },
    ch: {
        category: "生成艺术",
        date: "2026年11月24日",
        title: "如何细读一幅生成图像",
        deck: "从宇航员、马和月亮开始，看一幅画的构图如何引导视线。",
        preview: [
            "马抬起一条前腿，宇航员几乎一动不动。身后，一弯亮月划破夜空。即使把图片缩小，这三个轮廓也足以讲出大半个故事。",
            "试着用手遮住月亮。骑手忽然显得更沉，更贴近地面。移开手，目光便沿着一个三角形移动：从头盔到月亮，再落到马蹄的影子上。",
            "比较两幅生成图像时，这个小实验很有用。即使画面包含提示词中的每个物体，视线依然可能落在意料之外的地方。"
        ]
    }
}, {
    slug: "from-prompt-to-process",
    cover: new URL("../images/magazine/ai-milestones-cover.png", import.meta.url).href,
    en: {
        category: "AI milestones · Science & creative work",
        date: "December 3, 2026",
        title: "From Prompt to Process",
        deck: "The AI milestones that changed creative work. An illustrated retrospective, November 2024–November 2026.",
        preview: [
            "Read AI newsletters for long enough and every week begins to sound like a turning point. Another model tops a leaderboard. Another demo promises to change work. The announcements accumulate faster than an explanation of what has actually become possible.",
            "I went back through a personal newsletter archive and dated original sources to ask a narrower question: which developments changed what people could do? The resulting research atlas contains 80 selected events between 15 November 2024 and 3 November 2026. This essay follows the connections between them, with a compact timeline of the milestones most relevant to creative work, software and science.",
            "The strongest thread is the move from a single prompt to a working process. Models increasingly combine reasoning with tools, inspect intermediate results and continue across several steps. For an artist, that can mean revising a character without rebuilding the entire image. For a developer, it can mean letting a system edit code, run a test and respond to the failure. Neither workflow makes judgment optional. Both change where judgment matters."
        ]
    },
    ch: {
        category: "AI 里程碑 · 科学与创作",
        date: "2026年12月3日",
        title: "从提示词到工作流程",
        deck: "改变创作的 AI 里程碑：2024年11月至2026年11月图解回顾。英文全文。",
        preview: [
            "读 AI 新闻久了，几乎每周都像一个转折点：新模型登上榜首，新演示承诺改变工作。但发布消息越来越多，并不意味着我们更清楚究竟有哪些事情变得可行。",
            "我重新梳理了个人新闻邮件档案和注明日期的原始资料，筛选出2024年11月15日至2026年11月3日的80项事件。这篇文章以精简时间线串联其中与创作、软件和科学最相关的变化。",
            "主线是从一次提示走向连续的工作流程。模型开始结合推理与工具，检查中间结果，再决定下一步。艺术家可以修改角色而不必重做整个画面；开发者可以让系统修改代码、运行测试并处理失败。判断仍然重要，只是发挥作用的位置发生了变化。英文全文包含图解时间线、分析和参考来源。"
        ]
    }
}];

export function SubscriptionOffer({ slug, language }: { slug: string; language: Language }) {
    const [annual, setAnnual] = useState(false);
    const zh = language === "ch";
    const links = publicationLinks(publication, slug, annual);
    return (
        <div className="subscription-offer">
            <div className="mag-blur" aria-hidden="true"><i /><i /><i /></div>
            <section className="mag-offer" aria-labelledby="mag-offer-title">
                <div className="mag-intro">
                    <h2 id="mag-offer-title">{zh ? "继续阅读" : "Continue reading"}</h2>
                    <p>{zh ? "订阅可解锁本篇全文和杂志中的所有付费文章。" : "One subscription opens the rest of this essay and every paid article in the magazine."}</p>
                    {links && <a className="mag-existing" href={links.post}>{zh ? "已订阅？在 Substack 阅读全文 ↗" : "Already subscribed? Read on Substack ↗"}</a>}
                </div>
                <div className="mag-plans">
                    <fieldset className="mag-switch">
                        <legend className="visually-hidden">{zh ? "付费周期" : "Billing interval"}</legend>
                        {([false, true] as const).map(year => (
                            <label key={String(year)}>
                                <input type="radio" name="billing-interval" checked={annual === year} onChange={() => setAnnual(year)} />
                                <span>{year ? (zh ? "年付" : "Yearly") : (zh ? "月付" : "Monthly")}</span>
                            </label>
                        ))}
                    </fieldset>
                    <div aria-live="polite" aria-atomic="true" className="mag-price-details">
                        <p className="mag-price"><strong>{annual ? "30 €" : "5 €"}</strong> {annual ? (zh ? "/ 年" : "/ year") : (zh ? "/ 月" : "/ month")}</p>
                        <p>{annual ? (zh ? "每年支付 30 €，相当于每月 2.50 €，节省 50%。" : "Billed yearly. Equivalent to €2.50 per month. Save 50% over twelve monthly payments.") : (zh ? "每月支付 5 €。" : "Billed monthly at €5 per payment.")}</p>
                    </div>
                    {links ? <>
                        <a className="mag-cta" href={links.checkout}>{zh ? "在 Substack 选择方案 ↗" : "Choose plan on Substack ↗"}</a>
                        <small>{zh ? "登录后确认付费周期。" : "Sign in with your email and confirm your billing interval there."}</small>
                    </> : <p className="mag-pending">{zh ? "订阅预览 · 付费订阅尚未开放。" : "Membership preview · Paid subscriptions are not open yet."}</p>}
                </div>
            </section>
        </div>
    );
}
