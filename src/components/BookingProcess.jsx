import AnimateIn from "./AnimateIn";
import StarRating from "./StarRating";
import { bookingSteps, bookingTestimonial } from "../data/data";

export default function BookingProcess() {
    return (
        <section id="booking-process" className="px-auto mt-44">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-25">
                <div className="flex flex-col text-center md:text-left">
                    <AnimateIn delay={0.2}>
                        <p className="text-orange-500 font-medium uppercase mb-4">Table Reservation Process</p>
                    </AnimateIn>
                    <AnimateIn delay={0.2}>
                        <h2 className="text-4xl md:text-5xl mb-16">Reserve your table in three simple steps</h2>
                    </AnimateIn>
                    <AnimateIn className="flex gap-0.5 mb-6 justify-center md:justify-start">
                        <StarRating count={bookingTestimonial.rating} />
                    </AnimateIn>
                    <AnimateIn delay={0.2}>
                        <p className="text-zinc-600 max-w-xs max-md:mx-auto mb-4">"{bookingTestimonial.quote}"</p>
                    </AnimateIn>
                    <AnimateIn className="flex items-center justify-center md:justify-start gap-3">
                        <img src={bookingTestimonial.authorImg} alt={bookingTestimonial.authorName} className="size-12 rounded-full object-cover" />
                        <span className="text-lg">{bookingTestimonial.authorName}</span>
                    </AnimateIn>
                </div>

                <div className="space-y-14 text-left">
                    {bookingSteps.map((step, index) => (
                        <AnimateIn key={index} y={150} delay={index * 0.15} className="flex items-start gap-9">
                            <span className="text-orange-500 font-medium text-lg shrink-0">{step.number}</span>
                            <div className="flex flex-col">
                                <h3 className="text-xl mb-5">{step.title}</h3>
                                <p className="text-zinc-600">{step.description}</p>
                            </div>
                        </AnimateIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
