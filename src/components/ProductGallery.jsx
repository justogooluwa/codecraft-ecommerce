import { useState } from "react";
import { ZoomIn } from "lucide-react";

const ProductGallery = ({ images = [], name }) => {
  const [activeImage, setActiveImage] = useState(0);

  if (!images.length) {
    return (
      <div className="bg-gray-100 rounded-xl h-96 flex items-center justify-center">
        No product images available
      </div>
    );
  }

  return (
    <div>
      <div className="relative bg-gray-50 rounded-2xl overflow-hidden h-[420px]">
        <img
          src={images[activeImage]}
          alt={name}
          className="w-full h-full object-contain p-5"
        />

        <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow">
          <ZoomIn size={20} />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 mt-4">
        {images.map((image, index) => (
          <button
            key={image}
            onClick={() => setActiveImage(index)}
            className={`h-24 rounded-xl overflow-hidden border-2 ${
              activeImage === index
                ? "border-blue-600"
                : "border-gray-200"
            }`}
          >
            <img
              src={image}
              alt={`${name} ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;
