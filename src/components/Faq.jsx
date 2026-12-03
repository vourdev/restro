import { Plus, X } from "lucide-react";
import AnimateIn from "./AnimateIn";
import SectionHeading from "./SectionHeading";
import { faqs } from "../data/data";

export default function Faq() {
    return (
        <section id="faq" className="px-auto mt-44">
            <div className="max-w-3xl mx-auto">
                <SectionHeading eyebrow="FAQs" title="Frequently Asked Questions" className="mb-14" eyebrowClassName="mb-4" titleClassName="max-w-2xl" />

                <div className="space-y-3">
                    {faqs.map((faq, index) => (
                        <AnimateIn key={index} y={150} delay={index * 0.15}>
                            <details className="border border-slate-200 text-zinc-500 rounded-lg group">
                                <summary className="flex items-center justify-between p-4 cursor-pointer list-none hover:bg-slate-50/50 transition-colors [&::-webkit-details-marker]:hidden">
                                    <span className="text-zinc-700 pr-4">{faq.question}</span>
                                    <span className="size-7 rounded-full bg-black/5 grid place-content-center shrink-0">
                                        <Plus size={14} className="group-open:hidden" />
                                        <X size={14} className="hidden group-open:block" />
                                    </span>
                                </summary>
                                <p className="px-5 pb-4 leading-relaxed">{faq.answer}</p>
                            </details>
                        </AnimateIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
