import "tailwindcss";
import ProductCard from "../molecules/ProductCard";
import Navbar from "../molecules/Navbar";
import Banner from "../molecules/Banner";

const products = [
  { id: 1, name: "Mouse", price: 50000, image: "..." },
  { id: 2, name: "Teclado", price: 80000, image: "..." },
  
  {
    id: 3,
    name: "Pantalla",
    price: 90000,
    image:
      "https://th.bing.com/th/id/OIP.7QiQBQzFHI6qKBUwbrYh9QHaEK?w=186&h=104&c=7&r=0&o=7&pid=1.7&rm=3",
  },
  {
    id: 2,
    name: "portatil",
    price: 800000,
    image:
      "data:image/webp;base64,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",
  },
];

function Home() {
  return (
    <section>
        
        <Navbar />

        <Banner />
        <h2 className="text-4xl font-bold m-2">Ofertas del día</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-2.5 bg-gray-100 py-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
        </div>

        <h2 className="text-4xl font-bold m-2">Seleccionados para ti</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-2.5 bg-gray-100 py-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

    </section>
  );
}

export default Home;
