import "tailwindcss"

type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
};

type Props = {
    product: Product;
};

function ProductCard({ product }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg/30 transition">

      <img
        src={product.image}
        className="w-full h-40 object-cover rounded-lg"
      />

      <h3 className="mt-2 font-semibold text-gray-800">
        {product.name}
      </h3>

      <p className="text-green-600 font-bold text-lg">
        ${product.price}
      </p>

      <button className="mt-2 w-full bg-blue-500 text-white py-1 rounded-md hover:bg-blue-600 transition">
        Comprar
      </button>

    </div>
  );
}

export default ProductCard;