export default function Card({ title, description, image, price }) {
  return (
    <div className="bg-black/50 backdrop-blur-md rounded-xl shadow-lg border border-yellow-400 overflow-hidden transform hover:scale-105 transition">
      <img src={image} alt={title} className="w-full h-64 object-cover" />
      <div className="p-4">
        <h2 className="font-bold text-xl text-yellow-400 mb-2">{title}</h2>
        <p className="text-white/80 mb-2">{description}</p>
        {price && <p className="text-yellow-300 font-semibold">${price}</p>}
      </div>
    </div>
  );
}
