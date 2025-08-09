import { Product } from "@/types/product";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="overflow-hidden hover:shadow-lg transition-shadow rounded-lg bg-white">
      <div className="relative">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.title}
          className="w-full h-48 object-cover"
        />
        <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
          {product.category}
        </span>
      </div>

      <div className="p-4">
        <h4 className="font-semibold text-lg mb-1 line-clamp-1">
          {product.title}
        </h4>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        <span className="text-sm text-gray-500 mb-2">Bogotá, Colombia</span>
        <span className="text-sm text-gray-500">Hace 20 meses</span>
      </div>

      <div className="p-4 pt-2 flex justify-between items-center border-t border-gray-100">
        <span className="text-2xl font-bold text-blue-600">
          ${product.price.toLocaleString()}
        </span>
        <button className="border border-gray-300 text-gray-700 px-3 py-1 rounded hover:bg-gray-100 transition-colors text-sm">
          Ver detalles
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
