import { useState } from "react";
import Header from "./components/Header";
import ProductGallery from "./components/ProductGallery";
import ProductInfo from "./components/ProductInfo";
import Lightbox from "./components/Lightbox";

import product1 from "./assets/image-product-1.png";
import product2 from "./assets/image-product-2.png";
import product3 from "./assets/image-product-3.png";
import product4 from "./assets/image-product-4.png";

export type ProductImage = {
  full: string;
  thumbnail: string;
};

const images: ProductImage[] = [
  { full: product1, thumbnail: product1 },
  { full: product2, thumbnail: product2 },
  { full: product3, thumbnail: product3 },
  { full: product4, thumbnail: product4 },
];

function App() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(0);
  const [cartQuantity, setCartQuantity] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleAddToCart = () => {
    if (quantity === 0) return;
    setCartQuantity(quantity);
  };

  const handleRemoveFromCart = () => {
    setCartQuantity(0);
  };

  return (
    <>
      <div className="page">
        <Header
          cartQuantity={cartQuantity}
          isCartOpen={isCartOpen}
          isMobileMenuOpen={isMobileMenuOpen}
          onCartClick={() => setIsCartOpen((prev) => !prev)}
          onRemoveFromCart={handleRemoveFromCart}
          productThumbnail={images[0].thumbnail}
          onMenuOpen={() => setIsMobileMenuOpen(true)}
          onMenuClose={() => setIsMobileMenuOpen(false)}
        />

        <main className="product-layout">
          <ProductGallery
            images={images}
            selectedImage={selectedImage}
            onSelectImage={setSelectedImage}
            onOpenLightbox={() => setIsLightboxOpen(true)}
          />

          <ProductInfo
            quantity={quantity}
            onDecrease={() => setQuantity((prev) => Math.max(0, prev - 1))}
            onIncrease={() => setQuantity((prev) => prev + 1)}
            onAddToCart={handleAddToCart}
          />
        </main>
      </div>

      {isLightboxOpen && (
        <Lightbox
          images={images}
          selectedImage={selectedImage}
          onSelectImage={setSelectedImage}
          onClose={() => setIsLightboxOpen(false)}
        />
      )}
    </>
  );
}

export default App;