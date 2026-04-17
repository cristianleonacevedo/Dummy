import "tailwindcss";
import OIP from "../images/OIP.webp";

function Banner() {
  return (
    <section
      style={{ backgroundImage: `url(${OIP})` }}
      className="relative min-h-screen flex flex-col justify-center items-center text-center
         bg-cover bg-center text-black"
    >
      <div className="absolute inset-0 bg-pink-300/40"></div>

      <h2 className="text-4xl font-bold relative z-10 text-white flex items-center justify-center h-full">
        Kana Store
      </h2>
      <h3 className="p-1">
        La mejor tienda disponible en internet y<br /> la mas economica
      </h3>
    </section>
  );
}

export default Banner;
