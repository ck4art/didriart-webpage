"use client";

import * as React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Instagram, Linkedin, Moon, Sun, Youtube } from "lucide-react";

function Footerdemo({
    isDarkMode,
    setIsDarkMode
}: {
    isDarkMode: boolean;
    setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}) {
    const navigate = useNavigate();
    const location = useLocation();

    const goToSection = (sectionId: string) => {
        if (location.pathname !== "/") {
            navigate("/", { state: { scrollTo: sectionId } });
            return;
        }

        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <footer
            id="site-footer" lang="en"
            className="relative border-t bg-background text-foreground transition-colors duration-300"
        >
            <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 lg:px-8">
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
                    <div className="relative">
                        <h2 className="mb-4 text-3xl font-bold tracking-tight">Free newsletter</h2>
                        <p>New work, essays and travel notes by email. Unsubscribe at any time.</p>
                        <form id="sib-form" aria-label="Free newsletter" method="post" action="https://9a284304.sibforms.com/serve/MUIFALkAhubCMUAkpX-JA0XyHsxlo-w6pkuCJlVRVCPHYKfcxLc31znG2Ac2NjqRvcp5AOLmiFs580D3CTaxioXc_AO54nRtvIAspyOqnOmS4BIFUQWuUbDD72n-bjaIAUUx0GkG-P_ca8OqxnQwLuOr6FxUmo0cRfQ9OFIkVg48DWrdvnAYKMNiWTThpVSvpmeTXo5pz9rXMHm7Kg==" className="footer-form">
                            <label htmlFor="EMAIL">Email address</label>
                            <input id="EMAIL" name="EMAIL" type="email" autoComplete="email" required />
                            <input type="text" name="email_address_check" defaultValue="" tabIndex={-1} autoComplete="off" hidden />
                            <input type="hidden" name="locale" value="en" />
                            {/* Brevo requires MESSAGE. Only send the explicit subscription choice. */}
                            <label className="newsletter-choice">
                                <input type="checkbox" required name="MESSAGE" value="I would like to receive the free didri.art newsletter." />
                                <span>I agree to receive the free newsletter via Brevo.</span>
                            </label>
                            <small><Link to="/privacy/">Privacy policy</Link></small>
                            <button type="submit" className="site-action">Subscribe for free</button>
                        </form>
                    </div>
                    <div>
                        <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
                        <nav className="space-y-2 text-sm">
                            <button type="button" onClick={() => goToSection("hero")} className="block bg-transparent p-0 text-left transition-colors hover:text-primary">Home</button>
                            <button type="button" onClick={() => goToSection("about")} className="block bg-transparent p-0 text-left transition-colors hover:text-primary">About</button>
                            <button type="button" onClick={() => goToSection("portfolio")} className="block bg-transparent p-0 text-left transition-colors hover:text-primary">Portfolio</button>
                            <button type="button" onClick={() => goToSection("news")} className="block bg-transparent p-0 text-left transition-colors hover:text-primary">Blog Posts</button>
                            <Link to="/gallery/ai-art/" className="block transition-colors hover:text-primary">AI Art Gallery</Link>
                        </nav>
                    </div>
                    <div id="contact">
                        <h3 className="mb-4 text-lg font-semibold">Contact me</h3>
                        <address className="space-y-2 text-sm not-italic text-muted-foreground">
                            <p>Freiburg, Germany</p>
                            <a href="mailto:ck@didriart.com">ck@didriart.com</a>
                        </address>
                        <form className="footer-form" method="post" action="mailto:ck@didriart.com" encType="text/plain" aria-label="Contact Christoph" onSubmit={event => {
                            event.preventDefault();
                            const data = new FormData(event.currentTarget);
                            const body = encodeURIComponent(String(data.get("message")).trim());
                            window.location.href = "mailto:ck@didriart.com?subject=didri.art%20enquiry&body=" + body;
                        }}>
                            <label htmlFor="contact-message">Your project or question</label>
                            <textarea id="contact-message" name="message" rows={3} maxLength={800} required />
                            <button type="submit" className="site-action">Open email draft</button>
                            <small>Review and send in your email app, or write to the address above.</small>
                        </form>
                    </div>
                    <div className="relative">
                        <h3 className="mb-4 text-lg font-semibold">Follow me</h3>
                        <div className="mb-6 space-y-5">
                            <div>
                                <p className="mb-2 text-sm font-semibold">Private</p>
                                <div className="flex space-x-4">
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button variant="outline" size="icon" className="rounded-full" asChild>
                                                    <a href="https://www.instagram.com/ck_4rt" target="_blank" rel="noreferrer">
                                                        <Instagram className="h-4 w-4" />
                                                        <span className="sr-only">Private Instagram</span>
                                                    </a>
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>Private Instagram</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button variant="outline" size="icon" className="rounded-full" asChild>
                                                    <a href="https://www.linkedin.com/in/christophkiefer/" target="_blank" rel="noreferrer">
                                                        <Linkedin className="h-4 w-4" />
                                                        <span className="sr-only">Christoph Kiefer on LinkedIn</span>
                                                    </a>
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>Christoph Kiefer on LinkedIn</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                </div>
                            </div>
                            <div>
                                <p className="mb-2 text-sm font-semibold">didri.art</p>
                                <div className="flex space-x-4">
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button variant="outline" size="icon" className="rounded-full" asChild>
                                                    <a href="https://www.instagram.com/didri.art/" target="_blank" rel="noreferrer">
                                                        <Instagram className="h-4 w-4" />
                                                        <span className="sr-only">didri.art Instagram</span>
                                                    </a>
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>didri.art Instagram</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                </div>
                            </div>
                            <div>
                                <p className="mb-2 text-sm font-semibold">Personalens</p>
                                <div className="flex flex-wrap gap-4">
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button variant="outline" size="icon" className="rounded-full font-semibold" asChild>
                                                    <a href="https://x.com/PersonaLensAI" target="_blank" rel="noreferrer">
                                                        <span className="text-sm">X</span>
                                                        <span className="sr-only">Personalens X</span>
                                                    </a>
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>Personalens on X</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button variant="outline" size="icon" className="rounded-full" asChild>
                                                    <a href="https://www.instagram.com/personalensai/" target="_blank" rel="noreferrer">
                                                        <Instagram className="h-4 w-4" />
                                                        <span className="sr-only">Personalens Instagram</span>
                                                    </a>
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>Personalens Instagram</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button variant="outline" size="icon" className="rounded-full" asChild>
                                                    <a href="https://www.youtube.com/@PersonaLensAI" target="_blank" rel="noreferrer">
                                                        <Youtube className="h-4 w-4" />
                                                        <span className="sr-only">Personalens YouTube</span>
                                                    </a>
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>Personalens YouTube</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button variant="outline" size="icon" className="rounded-full font-semibold text-[0.68rem]" asChild>
                                                    <a href="https://xhslink.com/m/4Y8CgeDRlGd" target="_blank" rel="noreferrer">
                                                        <span>R</span>
                                                        <span className="sr-only">Personalens Rednote</span>
                                                    </a>
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>Personalens Rednote</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Sun className="h-4 w-4" />
                            <Switch id="dark-mode" checked={isDarkMode} onCheckedChange={setIsDarkMode} />
                            <Moon className="h-4 w-4" />
                            <Label htmlFor="dark-mode" className="sr-only">
                                Toggle dark mode
                            </Label>
                        </div>
                    </div>
                </div>
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-input pt-8 text-center md:flex-row">
                    <p className="text-sm text-muted-foreground">
                        © 2026 didri.art. All rights reserved.
                    </p>
                    <nav className="legal-links" aria-label="Site information">
                        <Link to="/impressum/">Impressum</Link>
                        <Link to="/privacy/">Privacy Policy</Link>
                        <Link to="/terms/">Terms of Use</Link>
                        <Link to="/cookies/">Cookie Settings</Link>
                    </nav>
                </div>
            </div>
        </footer>
    );
}

export { Footerdemo };
