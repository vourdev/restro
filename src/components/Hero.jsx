import AnimateIn from "./AnimateIn";
import StarRating from "./StarRating";

const guestAvatars = ["/assets/user-1.jpeg", "/assets/user-2.jpeg", "/assets/user-3.jpeg", "/assets/user-4.jpeg"];

export default function Hero() {
    return (
        <section className="flex flex-col items-center min-h-screen justify-center bg-[url('/assets/heroBanner.png')] bg-cover bg-center bg-no-repeat px-4 pt-20">
            <AnimateIn y={-20} delay={0.2}>
                <p className="text-orange-600">WHERE FLAVOR MEETS ELEGANCE</p>
            </AnimateIn>
            <AnimateIn>
                <h1 className="text-5xl md:text-6xl font-medium max-w-3xl text-center mt-5 font-urbanist text-balance">
                    Crafted for unforgettable dining moments
                </h1>
            </AnimateIn>
            <AnimateIn delay={0.2}>
                <p className="text-zinc-600 max-w-md text-center mt-3">
                    Experience carefully curated menus, fresh local ingredients and impeccable service in a space made for every celebration.
                </p>
            </AnimateIn>
            <AnimateIn>
                <a href="#booking-process" className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-3 mt-8 rounded-full block transition">
                    Book a table
                </a>
            </AnimateIn>
            <AnimateIn className="flex items-center justify-center md:justify-start mt-9">
                <div className="flex -space-x-3.5 pr-3">
                    {guestAvatars.map((src, index) => (
                        <img key={index} src={src} alt="guest" className="size-10 border-2 border-slate-50 rounded-full hover:-translate-y-px transition" />
                    ))}
                </div>
                <div>
                    <div className="flex items-center gap-0.5">
                        <StarRating count={5} className="size-3.5" />
                    </div>
                    <p className="text-zinc-800">4.8/5 Rating - 10,000 reviews</p>
                </div>
            </AnimateIn>
        </section>
    );
}
