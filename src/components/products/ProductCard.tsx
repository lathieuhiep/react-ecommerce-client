import type {Product} from "../../types/product.tsx";
import Image from "../common/Image.tsx";

type ProductCardProps = {
    product: Product
}

export default function ProductCard({product}: ProductCardProps) {
    return (
        <div className="border rounded-lg p-4 shadow hover:shadow-md transition">
            <Image src={product.image}
                   className="h-40 w-full object-contain mb-4"
                   alt={product.title}
            />

            <h2 className="text-sm font-medium mb-2 line-clamp-2">
                {product.title}
            </h2>

            <p className="text-lg font-bold text-red-500">
                ${product.price}
            </p>
        </div>
    )
}