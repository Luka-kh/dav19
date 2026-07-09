import type { ProductImage } from "../App";

type ProductGalleryProps = {
  images: ProductImage[];
  selectedImage: number;
  onSelectImage: (index: number) => void;
  onOpenLightbox: () => void;
};

function ProductGallery({
  images,
  selectedImage,
  onSelectImage,
  onOpenLightbox,
}: ProductGalleryProps) {
  const goPrev = () => {
    onSelectImage(selectedImage === 0 ? images.length - 1 : selectedImage - 1);
  };

  const goNext = () => {
    onSelectImage(selectedImage === images.length - 1 ? 0 : selectedImage + 1);
  };

  const handleMainImageClick = () => {
    if (window.innerWidth > 768) {
      onOpenLightbox();
    }
  };

  return (
    <section className="gallery">
      <div className="main-image-wrap">
        <button
          className="main-image-button"
          onClick={handleMainImageClick}
          type="button"
        >
          <img
            className="main-product-image"
            src={images[selectedImage].full}
            alt="Fall Limited Edition Sneakers"
          />
        </button>

        <button
          className="mobile-gallery-arrow left"
          onClick={goPrev}
          aria-label="Previous image"
          type="button"
        >
          ‹
        </button>

        <button
          className="mobile-gallery-arrow right"
          onClick={goNext}
          aria-label="Next image"
          type="button"
        >
          ›
        </button>
      </div>

      <div className="thumbnail-row">
        {images.map((image, index) => (
          <button
            key={index}
            className={`thumbnail-button ${
              selectedImage === index ? "selected" : ""
            }`}
            onClick={() => onSelectImage(index)}
            type="button"
          >
            <img src={image.thumbnail} alt={`Product thumbnail ${index + 1}`} />
          </button>
        ))}
      </div>
    </section>
  );
}

export default ProductGallery;