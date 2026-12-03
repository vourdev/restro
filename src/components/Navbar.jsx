import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data/data";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <nav className={`fixed top-0 z-20 px-auto w-full transition-all duration-300 ${isScrolled ? "bg-white/70 backdrop-blur-md" : "bg-transparent"}`}>
                <div className="flex items-center justify-between font-medium py-4 mx-auto max-w-7xl">
                    <a href="/">
                        <img src="/assets/logo.svg" alt="logo" />
                    </a>

                    <div className="hidden md:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <a key={link.name} href={link.href} className="hover:text-zinc-600">
                                {link.name}
                            </a>
                        ))}
                    </div>

                    <a href="#booking-process" className="hidden md:block bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full transition">
                        Book a table
                    </a>

                    <button onClick={() => setIsOpen(true)} className="md:hidden bg-zinc-800 text-white p-2 rounded-md aspect-square">
                        <Menu />
                    </button>
                </div>
            </nav>

            <div className={`flex flex-col items-center justify-center p-8 fixed inset-0 bg-white/70 backdrop-blur-md z-40 transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
                <div className="flex flex-col items-center space-y-6 font-medium">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className="text-2xl text-zinc-800 hover:text-orange-500 transition" onClick={() => setIsOpen(false)}>
                            {link.name}
                        </a>
                    ))}
                    <button onClick={() => setIsOpen(false)} className="bg-zinc-800 text-white p-2 rounded-md aspect-square">
                        <X />
                    </button>
                </div>
            </div>
        </>
    );
}
