import { useState } from "react";
import { motion } from "motion/react";
import AnimateIn from "./AnimateIn";
import SectionHeading from "./SectionHeading";
import { dishes } from "../data/data";

export default function Dishes() {
    const [rotations, setRotations] = useState({});

    const spin = (index) => setRotations((prev) => ({ ...prev, [index]: (prev[index] || 0) + 180 }));

    return (
        <section id="dishes" className="px-auto mt-44">
            <SectionHeading eyebrow="Chef's Signature Selection" title="Discover our signature dishes" titleDelay={0} />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-18 max-w-5xl mx-auto">
                {dishes.map((dish, index) => (
                    <AnimateIn
                        key={index}
                        y={80}
                        delay={index * 0.1}
                        className="flex flex-col items-center text-center shrink-0 cursor-pointer"
                        onMouseEnter={() => spin(index)}
                    >
                        <motion.div animate={{ rotate: rotations[index] || 0 }} transition={{ type: "spring", stiffness: 80, damping: 15 }}>
                            <img src={dish.img} alt={dish.title} className="size-30 md:size-35 object-cover" />
                        </motion.div>
                        <h3 className="mt-5">{dish.title}</h3>
                        <p className="mt-2 text-zinc-600">{dish.price}</p>
                    </AnimateIn>
                ))}
            </div>
        </section>
    );
}
