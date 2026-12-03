import { Mail, Phone } from "lucide-react";
import AnimateIn from "./AnimateIn";
import { quickLinks, sitemapLinks, socialLinks } from "../data/data";

function LinkColumn({ title, links }) {
    return (
        <div>
            <p className="font-medium mb-5">{title}</p>
            <div className="flex flex-col gap-2.5">
                {links.map((link, index) => (
                    <AnimateIn key={link.name} delay={index * 0.05}>
                        <a href={link.href} className="text-zinc-600 hover:text-zinc-500">
                            {link.name}
                        </a>
                    </AnimateIn>
                ))}
            </div>
        </div>
    );
}

export default function Footer() {
    return (
        <footer className="px-auto relative mt-44 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-wrap gap-6 justify-between pb-8">
                    <div className="flex flex-col items-start text-left">
                        <AnimateIn>
                            <img src="/assets/logo.svg" alt="logo" />
                        </AnimateIn>
                        <AnimateIn delay={0.2}>
                            <p className="mt-3 text-sm/5.5 text-zinc-600 max-w-81.25">
                                Serving freshly prepared dishes with authentic flavors, premium ingredients and exceptional hospitality every day.
                            </p>
                        </AnimateIn>
                        <div className="flex items-center gap-1.5 mt-6">
                            {socialLinks.map((social, index) => (
                                <AnimateIn key={index} delay={index * 0.05}>
                                    <a href={social.href} className="size-7.5 rounded-full border border-slate-300 grid place-content-center">
                                        {social.icon}
                                    </a>
                                </AnimateIn>
                            ))}
                        </div>
                    </div>

                    <LinkColumn title="Quick Links" links={quickLinks} />

                    <div>
                        <p className="font-medium mb-5">Get in Touch</p>
                        <div className="space-y-2">
                            <AnimateIn>
                                <a href="mailto:hello@example.com" className="flex items-center gap-1 text-zinc-600 hover:text-zinc-500">
                                    <Mail size={16} className="shrink-0" />
                                    hello@example.com
                                </a>
                            </AnimateIn>
                            <AnimateIn delay={0.2}>
                                <a href="tel:987-654-3210" className="flex items-center gap-1 text-zinc-600 hover:text-zinc-500">
                                    <Phone size={16} className="shrink-0" />
                                    987-654-3210
                                </a>
                            </AnimateIn>
                        </div>
                    </div>

                    <LinkColumn title="Sitemap" links={sitemapLinks} />
                </div>

                <div className="border-t text-zinc-500 border-slate-200 py-4.5 flex justify-between items-center">
                    <p>© 2026. All Right Reserved.</p>
                    <p>
                        Designed by <a href="https://greatstack.dev">GreatStack</a>
                    </p>
                </div>
            </div>

            <div className="absolute inset-0 text-center select-none -z-1 pointer-events-none">
                <span className="text-[300px] tracking-wide font-urbanist font-semibold text-zinc-100/70">Restro</span>
            </div>
        </footer>
    );
}
