import { Link } from "react-router-dom";
import { CookieSettings } from "./preferences";
import { pages } from "./pages";

const email = <a href="mailto:ck@didriart.com">ck@didriart.com</a>;

const sections = {
    "/impressum/": <>
        <h2>Publisher and editorial contact</h2>
        <address>Christoph Kiefer<br />Freiburg, Germany<br />{email}</address>
        <p>For questions about an article, a commission or permission to use an image, please email me with the title or a link to the work.</p>
        <p><Link to="/privacy/">Privacy policy</Link> · <Link to="/terms/">Terms of use</Link></p>
    </>,
    "/privacy/": <>
        <p>Christoph Kiefer, Freiburg, Germany, is responsible for this website. For privacy requests, write to {email}. <Link to="/impressum/">Publisher details</Link></p>
        <h2>Website delivery</h2>
        <p>GitHub Pages hosts this site. GitHub receives technical request data and logs visitor IP addresses for security. The purpose is to deliver the pages and protect the service (legitimate interests, GDPR Art. 6(1)(f)). GitHub manages its logs and their retention. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement</a>.</p>
        <h2>Email and newsletter</h2>
        <p>The contact form creates a draft in your email app. If you send it, I use your address and message to handle the request or prepare a commission (GDPR Art. 6(1)(f) or (b)). I retain correspondence while needed for the request and any applicable record-keeping duties.</p>
        <p>Submitting the separate newsletter form sends your email address and technical request data to <a href="https://www.brevo.com/legal/privacypolicy/">Brevo</a> to manage your subscription. Subscribing is voluntary and based on consent (GDPR Art. 6(1)(a)). Use the unsubscribe link or email me to withdraw consent at any time. Delivery stops on withdrawal. Records may be kept where needed to document consent or prevent further mailings.</p>
        <h2>Storage and external media</h2>
        <p>This site uses browser storage to remember display choices you make until you reset them. Optional embeds stay off unless you allow a provider for the current tab. The choice is kept in session storage. You can withdraw consent for future embeds in <Link to="/cookies/">Cookie settings</Link> (GDPR Art. 6(1)(a)).</p>
        <p>When enabled, <a href="https://policies.google.com/privacy">YouTube</a>, <a href="https://privacycenter.instagram.com/policy/">Instagram</a> or <a href="https://x.com/en/privacy">X</a> may receive your IP address, browser and page information, set cookies and associate activity with a signed-in account. Following a link to <a href="https://substack.com/privacy">Substack</a> opens its own service for subscriptions and payments. No payment details are entered on didriart.com.</p>
        <p>Providers may process data outside the European Economic Area, including in the United States. Their privacy notices explain their retention policies and international transfer safeguards. Contact me for information about the arrangements applicable to your data.</p>
        <h2>Your rights</h2>
        <p>You may request access, correction, erasure, restriction or portability where applicable. You may object to processing based on legitimate interests and withdraw consent without affecting prior processing. You may also complain to a data protection authority, including the <a href="https://www.baden-wuerttemberg.datenschutz.de/">authority in Baden-Württemberg</a>.</p>
    </>,
    "/terms/": <>
        <h2>Artwork and articles</h2>
        <p>You are welcome to share links to these pages. For prints, republication, adaptations or commercial use, contact {email} with the intended use and a link to the work. Rights in third-party material remain with the respective rights holders. Statutory exceptions and any licences specified for individual works remain unaffected.</p>
        <h2>Magazine subscriptions</h2>
        <p>Premium previews link to <a href="https://didriartmagazine.substack.com/subscribe">Didriart Magazine on Substack</a>. Review the price, billing interval and applicable terms there before confirming. Manage your subscription through Substack. Joining the free didri.art newsletter is separate.</p>
        <h2>Commissions</h2>
        <p>Sending an enquiry does not place an order. Scope, usage rights, delivery and fees are agreed separately.</p>
    </>,
    "/cookies/": <CookieSettings />
};

export function SiteInfo({ path }: { path: keyof typeof sections }) {
    return <main className="container content-section article-container site-info" lang="en">
        <h1>{pages[path].title}</h1>
        {sections[path]}
    </main>;
}
export const infoPaths = Object.keys(sections) as (keyof typeof sections)[];
