import AnimateIn from "./AnimateIn";

// Shared eyebrow + title block used by the centered sections.
export default function SectionHeading({ eyebrow, title, className = "mb-16", eyebrowClassName = "mb-3.5", titleClassName = "max-w-lg", titleDelay = 0.2 }) {
    return (
        <div className={`text-center ${className}`}>
            <AnimateIn delay={0.2}>
                <p className={`text-orange-500 font-medium uppercase ${eyebrowClassName}`}>{eyebrow}</p>
            </AnimateIn>
            <AnimateIn delay={titleDelay}>
                <h2 className={`text-4xl md:text-5xl ${titleClassName} mx-auto text-balance`}>{title}</h2>
            </AnimateIn>
        </div>
    );
}
