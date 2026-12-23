import React from "react";
import { Link } from "react-router-dom";
import { AiArtGallerySection } from "./ai-art-gallery";
import { curatedImages } from "./curated-images";
import { YouTubeVideo } from "./youtube-video";
import "./ai-art-article.css";

const references = [
    ["Kiefer, C.", "2022", "Text-to-image generation — presentation, 24 August 2022", "Original slides and speaker notes", "https://docs.google.com/presentation/d/1GQp-159YNr42EcZMFpdvq7A6KggXGkHP/edit"],
    ["Victoria and Albert Museum", "n.d.", "Digital art", "Collection history", "https://www.vam.ac.uk/articles/digital-art"],
    ["Kingma, D. P. & Welling, M.", "2013/2014", "Auto-Encoding Variational Bayes", "ICLR", "https://arxiv.org/abs/1312.6114"],
    ["Goodfellow, I. et al.", "2014", "Generative Adversarial Networks", "NeurIPS", "https://arxiv.org/abs/1406.2661"],
    ["Mordvintsev, A., Olah, C. & Tyka, M.", "2015", "Inceptionism: Going Deeper into Neural Networks", "Google Research", "https://research.google/blog/inceptionism-going-deeper-into-neural-networks/"],
    ["Gatys, L. A., Ecker, A. S. & Bethge, M.", "2015", "A Neural Algorithm of Artistic Style", "arXiv", "https://arxiv.org/abs/1508.06576"],
    ["Reed, S. et al.", "2016", "Generative Adversarial Text to Image Synthesis", "ICML", "https://arxiv.org/abs/1605.05396"],
    ["van den Oord, A., Kalchbrenner, N. & Kavukcuoglu, K.", "2016", "Pixel Recurrent Neural Networks", "ICML", "https://arxiv.org/abs/1601.06759"],
    ["Karras, T., Laine, S. & Aila, T.", "2018/2019", "A Style-Based Generator Architecture for Generative Adversarial Networks", "CVPR", "https://arxiv.org/abs/1812.04948"],
    ["Radford, A. et al.", "2021", "Learning Transferable Visual Models From Natural Language Supervision", "ICML", "https://arxiv.org/abs/2103.00020"],
    ["Goh, G. et al.", "2021", "Multimodal Neurons in Artificial Neural Networks", "Distill", "https://distill.pub/2021/multimodal-neurons/"],
    ["Ramesh, A. et al.", "2021", "Zero-Shot Text-to-Image Generation", "ICML", "https://arxiv.org/abs/2102.12092"],
    ["Esser, P., Rombach, R. & Ommer, B.", "2021", "Taming Transformers for High-Resolution Image Synthesis", "CVPR", "https://arxiv.org/abs/2012.09841"],
    ["Patashnik, O. et al.", "2021", "StyleCLIP: Text-Driven Manipulation of StyleGAN Imagery", "ICCV", "https://arxiv.org/abs/2103.17249"],
    ["Dayma, B. et al.", "2021–2022", "DALL·E mini", "Model card and project documentation", "https://huggingface.co/dalle-mini/dalle-mini"],
    ["Sohl-Dickstein, J. et al.", "2015", "Deep Unsupervised Learning using Nonequilibrium Thermodynamics", "ICML", "https://arxiv.org/abs/1503.03585"],
    ["Ho, J., Jain, A. & Abbeel, P.", "2020", "Denoising Diffusion Probabilistic Models", "NeurIPS", "https://arxiv.org/abs/2006.11239"],
    ["Dhariwal, P. & Nichol, A.", "2021", "Diffusion Models Beat GANs on Image Synthesis", "NeurIPS", "https://arxiv.org/abs/2105.05233"],
    ["Nichol, A. et al.", "2021/2022", "GLIDE: Towards Photorealistic Image Generation and Editing with Text-Guided Diffusion Models", "ICML", "https://arxiv.org/abs/2112.10741"],
    ["Ramesh, A. et al.", "2022", "Hierarchical Text-Conditional Image Generation with CLIP Latents", "DALL·E 2 paper", "https://arxiv.org/abs/2204.06125"],
    ["Saharia, C. et al.", "2022", "Photorealistic Text-to-Image Diffusion Models with Deep Language Understanding", "Imagen, NeurIPS", "https://arxiv.org/abs/2205.11487"],
    ["Yu, J. et al.", "2022", "Scaling Autoregressive Models for Content-Rich Text-to-Image Generation", "Parti", "https://arxiv.org/abs/2206.10789"],
    ["Gafni, O. et al.", "2022", "Make-A-Scene: Scene-Based Text-to-Image Generation with Human Priors", "ECCV", "https://arxiv.org/abs/2203.13131"],
    ["Rombach, R. et al.", "2021/2022", "High-Resolution Image Synthesis with Latent Diffusion Models", "CVPR", "https://arxiv.org/abs/2112.10752"],
    ["Stability AI", "2022", "Stable Diffusion Public Release", "22 August 2022", "https://stability.ai/news-updates/stable-diffusion-public-release"],
    ["Mauville", "2021", "MedCLIP", "Medical image captioning project cited in the original talk", "https://github.com/Mauville/MedCLIP"],
    ["Ruiz, N. et al.", "2022/2023", "DreamBooth: Fine Tuning Text-to-Image Diffusion Models for Subject-Driven Generation", "CVPR", "https://arxiv.org/abs/2208.12242"],
    ["Zhang, L., Rao, A. & Agrawala, M.", "2023", "Adding Conditional Control to Text-to-Image Diffusion Models", "ControlNet, ICCV", "https://arxiv.org/abs/2302.05543"],
    ["Podell, D. et al.", "2023", "SDXL: Improving Latent Diffusion Models for High-Resolution Image Synthesis", "arXiv", "https://arxiv.org/abs/2307.01952"],
    ["OpenAI", "2023", "DALL·E 3", "Research announcement", "https://openai.com/index/dall-e-3/"],
    ["Peebles, W. & Xie, S.", "2022/2023", "Scalable Diffusion Models with Transformers", "DiT, ICCV", "https://arxiv.org/abs/2212.09748"],
    ["Lipman, Y. et al.", "2022/2023", "Flow Matching for Generative Modeling", "ICLR", "https://arxiv.org/abs/2210.02747"],
    ["Black Forest Labs", "2024", "Announcing Black Forest Labs", "FLUX.1 release, 1 August 2024", "https://bfl.ai/blog/24-08-01-bfl"],
    ["OpenAI", "2025", "Introducing 4o Image Generation", "25 March 2025", "https://openai.com/index/introducing-4o-image-generation/"],
    ["Black Forest Labs", "2025", "Introducing FLUX.1 Kontext", "29 May 2025", "https://bfl.ai/blog/flux-1-kontext"],
    ["Black Forest Labs", "2026", "Introducing FLUX 3.1 Image", "3 December 2026", "https://bfl.ai/blog/flux-3-1"],
];

function Study({ id, caption }: { id: string; caption: string }) {
    const image = curatedImages.find(item => item.id === id)!;
    return <figure className="ai-history-study"><img src={image.src} alt={image.title} loading="lazy" /><figcaption>{caption}</figcaption></figure>;
}

export function AiArtArticle({ children }: { children?: React.ReactNode }) {
    return <article className="ai-history">
        <p className="ai-history-deck">From rules and neural textures to images we can describe, direct and revise.</p>
        <p className="ai-history-note">Based on my presentation of 24 August 2022. Adapted for this website and expanded on 10 December 2026. The section “After the talk” covers later developments; the gallery includes work from different years. [1]</p>
        <p>An astronaut riding a horse is an unlikely scene. In 2022, the startling part was that a few words could make it appear as a convincing image. The computer was no longer simply applying an effect to a photograph: language had become a way to propose a world.</p>
        <p>My talk explored how that change happened, what the models were actually doing, and where an artist or scientist might use them. Looking back, the central story is a gradual expansion of control: from specifying rules, to exploring learned representations, to steering a scene with words and references. This is a history of the main ideas, rather than a catalogue of every model release.</p>
        <nav className="ai-history-nav" aria-label="Article sections">
            {[["origins","Before prompts"],["language","Language meets images"],["diffusion","The diffusion turn"],["practice","Experiments and applications"],["after","After the talk"],["gallery","Selected work"]].map(([id,label]) => <button key={id} type="button" onClick={() => document.getElementById(`ai-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })}>{label}</button>)}
        </nav>

        <h2 id="ai-origins">Before prompts: teaching a machine what to draw</h2>
        <p>Generative images did not begin with deep learning. In the 1960s, artists such as Georg Nees, Frieder Nake and Vera Molnár explored procedures, geometry and controlled randomness. Harold Cohen’s AARON later made drawing decisions through a body of programmed knowledge. The artist designed a system capable of producing many images, rather than specifying every mark in one image. These were important artistic precedents, but their rules were not learned from web-scale image collections. [2]</p>
        <p>Learning changed the source of those rules. Variational autoencoders, introduced in 2013, connected images to a continuous latent space: a compact set of variables from which a decoder could construct an image. Generative adversarial networks followed in 2014. A generator produced samples while a discriminator learned to distinguish them from training examples; their competition improved the generator. One approach organised a probabilistic representation, the other learned through an adversarial training signal. [3, 4]</p>
        <p>In 2015, DeepDream made the internal preferences of recognition networks visible. Amplifying features produced eyes, creatures and repeating structures inside existing pictures. Neural style transfer offered another route: preserve aspects of one image’s content while matching texture statistics from another. The original style-transfer paper appeared in 2015, before the wider wave of applications in 2016. Neither technique was yet a general-purpose text-to-image system. [5, 6]</p>
        <p>There were already attempts to generate pictures from descriptions: Reed and colleagues demonstrated text-conditioned GANs for birds and flowers in 2016. Meanwhile, PixelRNN treated an image as a sequence of predictions. By 2018–2019, StyleGAN showed how a generator’s latent controls could separate broad facial structure from finer variation. Photorealistic faces were becoming impressive; asking for an arbitrary scene with several interacting subjects remained a much harder problem. [7–9]</p>

        <h2 id="ai-language">2021: language becomes a steering mechanism</h2>
        <p>CLIP helped connect two previously awkward worlds. It learned from image–text pairs, placing visual and textual representations in a shared space where matching pairs should be closer than mismatched pairs. CLIP itself does not paint an image. It can provide a similarity signal: how well does this candidate correspond to this description? That signal could guide an image generator or rank its results. [10]</p>
        <p>This distinction explains the creative explosion around CLIP. My slides highlighted Ryan Murdoch’s BigGAN–CLIP experiments and Katherine Crowson’s work on CLIP-guided diffusion, alongside StyleCLIP. Artists and developers were combining available parts into new instruments. A generator supplied the visual possibilities; language supplied a direction in which to search. VQGAN added a useful visual vocabulary: compress local image structure into discrete tokens, then let a transformer model relationships between them. [1, 13, 14]</p>
        <p>The original DALL·E, announced in 2021, used an autoregressive transformer to model text and image tokens together. It was not the same architecture as DALL·E 2. That distinction matters: the history is not one increasingly large model, but several competing ways of representing and constructing pictures. [12]</p>
        <h3>A neuroscience connection, with limits</h3>
        <p>One part of the talk connected CLIP to the famous “Jennifer Aniston neuron” research. The 2021 Distill study found units responding to concepts across different visual forms, including pictures and written names. This offered an intriguing analogy to concept-sensitive responses in the human brain. It did not establish that CLIP thinks, understands or sees as a human does; shared response patterns are evidence about representations, not an equivalence between systems. [11]</p>

        <h3>DALL·E mini: a pipeline you can take apart</h3>
        <p>DALL·E mini, later known as Craiyon, made this period especially accessible. It was an independent project, not a smaller official release of OpenAI’s DALL·E. Its sometimes awkward grids also made the gap between recognising a concept and composing it correctly unusually visible. [15]</p>
        <ol className="ai-history-steps">
            <li><strong>Encode the examples.</strong> A VQGAN encoder translates training images into discrete visual tokens; a BART-based text encoder represents their captions.</li>
            <li><strong>Learn to predict.</strong> An autoregressive decoder learns to predict image tokens conditioned on the caption and preceding tokens.</li>
            <li><strong>Generate and select.</strong> At inference, the system samples token sequences, decodes them into images with VQGAN, and uses CLIP to rank candidates against the prompt.</li>
        </ol>
        <p>The presentation discussed Conceptual Captions, Conceptual 12M and a subset of YFCC100M as data sources. Its small-model training figures described an early configuration, not every later Craiyon version. The lasting lesson is the division of labour: representation, generation and selection are different operations. A strong ranking model cannot repair every anatomical or compositional mistake made by the generator. [1, 15]</p>

        <h2 id="ai-diffusion">The diffusion turn: learn how structure returns</h2>
        <p>Diffusion offers another construction method. During training, noise is added to real examples at different levels. A network learns a denoising task, commonly predicting the added noise or a related quantity. At generation time, sampling starts from noise and repeatedly follows learned updates toward an image. The result is a new sample, not the recovery of a particular original photograph.</p>
        <p>The foundational diffusion work appeared in 2015; DDPMs in 2020 and the 2021 “Diffusion Models Beat GANs” paper helped establish their practical strength. Conditioning and guidance then made the process useful for text-to-image synthesis. GLIDE compared CLIP guidance with classifier-free guidance, showing that the latter could produce strong text-conditioned results. These are related techniques with different training and sampling mechanisms. [16–19]</p>
        <div className="ai-history-table-wrap"><table className="ai-history-table">
            <caption>The different routes converging in 2022</caption>
            <thead><tr><th>System</th><th>Key idea</th><th>What changed for the creator</th></tr></thead>
            <tbody>
                <tr><th>DALL·E 2</th><td>A prior predicts a CLIP image embedding; a diffusion decoder turns it into an image.</td><td>Compelling combinations of subjects and styles, plus variations and editing. [20]</td></tr>
                <tr><th>Imagen</th><td>A powerful text encoder conditions a cascade of diffusion models.</td><td>Language representation becomes central to visual fidelity and alignment. [21]</td></tr>
                <tr><th>Parti</th><td>An autoregressive model predicts discrete image tokens.</td><td>Shows that diffusion is not the only scalable path to rich scenes. [22]</td></tr>
                <tr><th>Make-A-Scene</th><td>Text is complemented by a scene layout.</td><td>The creator can specify where things belong, not only what they are. [23]</td></tr>
                <tr><th>Stable Diffusion</th><td>Denoising happens in a compressed latent representation.</td><td>Lower computational requirements and accessible weights support local experimentation. [24, 25]</td></tr>
            </tbody>
        </table></div>
        <p>Midjourney and DALL·E mini also appeared in my 2022 overview because access and interface design mattered alongside research advances. A system encountered through a community or an easy web interface could change artistic practice even when its full architecture was not disclosed. The presentation captured that moment of rapid expansion, rather than a settled ranking of the tools. [1]</p>
        <h3>Why latent diffusion mattered</h3>
        <p>Working directly with every pixel is expensive. Latent diffusion first uses an autoencoder to compress images, learns the generative process in that smaller representation, and decodes the final result back into pixels. Cross-attention allows text to influence the denoising network. A latent is a learned representation, not a literal dictionary of human concepts. [24]</p>
        <p>Stable Diffusion’s public release on 22 August 2022 came just two days before my talk. Its research lineage included the CompVis group’s latent-diffusion work and the collaboration around Stability AI; it was not the invention of a single founder. Available code and weights changed what people could inspect and customise, while the OpenRAIL licence still imposed conditions on use. [24, 25]</p>
        <Study id="09-foggy-island" caption="A foggy-island study from my DreamStudio archive. This is the kind of atmospheric landscape explored in the 2022 presentation: the prompt specifies an impression, while repeated selection determines the final image." />

        <h2 id="ai-practice">What I was trying to do with these tools</h2>
        <p>My DALL·E 2 logo experiments began with a deliberately specific brief: a man and a billy goat sitting together on a couch, with the goat holding a beer. The slides show changes in wording, candidate images and successive design choices. The useful experience was not simply that a picture appeared. It was learning which parts of an intention survived generation, which relations broke, and when another prompt helped less than direct editing would. [1]</p>
        <p>A logo needs more than an appealing illustration: a clear silhouette, legibility at small sizes, reproducible colour and intentional typography. The experiments were concept exploration, not proof that a finished identity system could be generated in one step. The talk’s “human or DALL·E 2?” comparisons raised a related question: visual plausibility can be surprising without telling us how an image was made or whether it fulfils its purpose.</p>
        <h3>Biomedical images require a different standard</h3>
        <p>The medical section asked whether language–image models could help with specialised imagery. It cited the early Mauville/MedCLIP project on medical image captioning, not a validated clinical image generator. The name should not be confused with later, separate projects using “MedCLIP.” For scientific work, an attractive anatomical-looking picture is only an illustration until its details have been checked. Plausibility and factual accuracy are different evaluation targets. [1, 26]</p>
        <h3>From still images to motion</h3>
        <p>The final part of the talk covered Disco Diffusion and Xander Steenbrugge’s “Voyage through Time.” The documented workflow involved many prompt variations, rendered candidates, manual selection, interpolation, smoothing, upscaling and video editing. The movement was built around the capabilities of image-generation pipelines, rather than produced by a contemporary end-to-end video model. It is a useful reminder that a convincing AI film can contain considerable directing and assembly work. [1]</p>
        <YouTubeVideo id="Bo3VZCjDhGI" title="Voyage through Time — a Generative AI journey" caption="Xander Steenbrugge / Neural Synesthesia. The example discussed in the 2022 presentation; this is a reference work, not my own video." />

        <h2 id="ai-after">After the talk: from generation to revision</h2>
        <p className="ai-history-note">The following retrospective was added on 10 December 2026. These developments were not part of the August 2022 presentation.</p>
        <ol className="ai-history-timeline">
            <li><span>Late 2022–2023</span><div><h3>Personalisation and spatial control</h3><p>DreamBooth, first submitted on 25 August 2022, showed how a few reference images could personalise a model to a subject. ControlNet subsequently made edges, depth, pose and segmentation useful spatial controls. SDXL improved latent-diffusion image synthesis, while DALL·E 3 placed greater emphasis on following detailed descriptions. The task was becoming “make this particular image,” not just “make a plausible image.” [27–30]</p></div></li>
            <li><span>2023–2024</span><div><h3>Transformers and flow-based generation</h3><p>Diffusion Transformers replaced a conventional U-Net backbone with a transformer operating on latent patches. Flow matching provided a way to learn vector fields transporting noise toward data. These are distinct design choices: the network architecture and the training objective should not be conflated. FLUX.1, released by Black Forest Labs on 1 August 2024, brought transformer-based flow generation into a widely used image-model family. [31–33]</p></div></li>
            <li><span>2025</span><div><h3>Editing becomes part of the conversation</h3><p>GPT‑4o image generation and FLUX.1 Kontext made iterative work with text and image inputs increasingly central. Reference images, preserved characters, readable text and targeted changes mattered because a creator usually wants to revise an existing idea. The relevant question shifted from the quality of a single sample to how reliably the system could carry an intention across several edits. [34, 35]</p></div></li>
            <li><span>2026</span><div><h3>Consistency, references and useful speed</h3><p>BFL’s 3 December announcement of FLUX 3.1 Image foregrounds multi-reference consistency, mask-based editing and fast iteration. These are the developer’s stated capabilities, not independent guarantees for every prompt. They illustrate the direction of the field: preserving details and making controlled revisions is becoming as consequential as generating an impressive first image. [36]</p></div></li>
        </ol>
        <p>This progression is not a clean replacement of one family by the next. Autoregressive models, diffusion, flow models, compression and guidance overlap and continue to influence one another. Nor does an improvement in benchmark preference automatically produce a more distinctive artistic voice. The most useful system is one whose controls help the creator make deliberate choices.</p>

        <h2 id="ai-gallery">Selected studies: what I look for in an image</h2>
        <p>I look at composition before detail, then at light, material, spatial relationships and the fit between technique and intention. A restrained sailboat image can be stronger than a crowded fantasy scene. An intricate portrait can succeed as a graphic study while still needing scrutiny for anatomy. The selection below brings those different visual questions together; it is a portfolio selection, not a controlled comparison of model quality.</p>
        <AiArtGallerySection />
        <p>For a reproducible comparison, I would keep the brief and generation settings explicit, inspect several seeds, record failure cases and distinguish prompt adherence from aesthetic preference. For a finished artwork, I also want to see what the creator chose to retain, change or remove. The history of generative images makes more sense when both kinds of judgement remain visible.</p>
        {children}
        <p>Related reading: <Link to="/speedpainting/">Speedpainting Videos</Link> follows the transition from recorded painting to Paints-UNDO’s imagined process. <Link to="/beyond-average-taste/">Beyond Average Taste</Link> explores the difference between average preference and individual visual judgement.</p>
        <section className="article-references" aria-label="References">
            <h2>References and original presentation</h2>
            <p>The original slides are the source for my experiments and the examples discussed in the talk. Research papers and release announcements provide the historical and technical context; later additions are identified above.</p>
            <ol>{references.map(([author,year,title,publication,href]) => <li key={href}>{author} ({year}). <a href={href} target="_blank" rel="noreferrer"><cite>{title}</cite></a>. {publication}.</li>)}</ol>
        </section>
    </article>;
}
