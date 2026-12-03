import LenisScroll from "./components/LenisScroll";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Stats from "./components/Stats";
import Dishes from "./components/Dishes";
import Features from "./components/Features";
import BookingProcess from "./components/BookingProcess";
import Timing from "./components/Timing";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import Cta from "./components/Cta";
import Footer from "./components/Footer";

export default function App() {
    return (
        <>
            <LenisScroll />
            <Navbar />
            <Hero />
            <About />
            <Stats />
            <Dishes />
            <Features />
            <BookingProcess />
            <Timing />
            <Testimonials />
            <Faq />
            <Cta />
            <Footer />
        </>
    );
}
