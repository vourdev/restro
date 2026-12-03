import { ChefHat, Heart, Leaf } from "lucide-react";
import AnimateIn from "./AnimateIn";
import SectionHeading from "./SectionHeading";
import { featuresData } from "../data/data";

const icons = { ChefHat, Leaf, Heart };

export default function Features() {
    return (
        <section id="features" className="px-auto mt-44">
            <SectionHeading eyebrow="What Sets Us Apart" title="Crafting memorable dining experiences" />

            <div className="flex flex-col md:flex-row items-center justify-between gap-14 max-w-7xl mx-auto">
                <div className="space-y-10 max-w-md">
                    {featuresData.map((feature, index) => {
                        const Icon = icons[feature.icon];
                        return (
                            <AnimateIn key={index} y={150} delay={index * 0.15} className="flex items-start gap-4 text-left">
                                {Icon && <Icon className="text-orange-500 size-5 shrink-0 mt-0.5" />}
                                <div>
                                    <h3 className="text-xl mb-2">{feature.title}</h3>
                                    <p className="text-zinc-600 max-w-sm">{feature.description}</p>
                                </div>
                            </AnimateIn>
                        );
                    })}
                </div>

                <AnimateIn x={50} y={0}>
                    <img src="/assets/chef.png" alt="Chef" className="w-full max-w-sm h-111 object-cover rounded-3xl" />
                </AnimateIn>
            </div>
        </section>
    );
}
