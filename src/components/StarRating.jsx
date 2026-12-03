import { Star } from "lucide-react";

export default function StarRating({ count, className = "size-4" }) {
    return Array.from({ length: count }).map((_, index) => (
        <Star key={index} className={`${className} fill-orange-500 text-orange-500`} />
    ));
}
