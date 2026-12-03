import AnimateIn from "./AnimateIn";
import SectionHeading from "./SectionHeading";
import StarRating from "./StarRating";
import { testimonials } from "../data/data";

export default function Testimonials() {
    return (
        <section id="testimonials" className="px-auto mt-44">
            <SectionHeading eyebrow="LOVED BY FOOD LOVERS" title="What Our Guests Say" className="mb-14" eyebrowClassName="mb-4" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-7xl mx-auto">
                {testimonials.map((testimonial, index) => (
                    <AnimateIn
                        key={index}
                        y={80}
                        delay={index * 0.1}
                        className="border border-slate-200 hover:bg-slate-50/50 rounded-2xl p-6 flex flex-col justify-between text-left"
                    >
                        <div>
                            <div className="flex gap-0.5 mb-4">
                                <StarRating count={testimonial.rating} />
                            </div>
                            <p className="text-zinc-600 leading-relaxed mb-6">"{testimonial.review}"</p>
                        </div>
                        <div className="flex items-center gap-3 mt-auto">
                            <img src={testimonial.avatar} alt={testimonial.name} className="size-11 rounded-full object-cover shrink-0" />
                            <div>
                                <p className="font-medium leading-tight mb-0.5">{testimonial.name}</p>
                                <p className="text-zinc-600">{testimonial.location}</p>
                            </div>
                        </div>
                    </AnimateIn>
                ))}
            </div>
        </section>
    );
}
