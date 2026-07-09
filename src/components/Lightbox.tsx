import type { ProductImage } from "../App";

type LightboxProps = {
  images: ProductImage[];
  selectedImage: number;
  onSelectImage: (index: number) => void;
  onClose: () => void;
};

function Lightbox({
  images,
  selectedImage,
  onSelectImage,
  onClose,
}: LightboxProps) {
  const goPrev = () => {
    onSelectImage(selectedImage === 0 ? images.length - 1 : selectedImage - 1);
  };

  const goNext = () => {
    onSelectImage(selectedImage === images.length - 1 ? 0 : selectedImage + 1);
  };

  return (
    <div className="lightbox-overlay">
      <div className="lightbox">
        <button
          className="lightbox-close"
          onClick={onClose}
          aria-label="Close lightbox"
          type="button"
        >
          ×
        </button>

        <div className="lightbox-image-wrap">
          <button
            className="lightbox-arrow left"
            onClick={goPrev}
            aria-label="Previous image"
            type="button"
          >
            ‹
          </button>

          <img
            className="lightbox-image"
            src={images[selectedImage].full}
            alt="Fall Limited Edition Sneakers"
          />

          <button
            className="lightbox-arrow right"
            onClick={goNext}
            aria-label="Next image"
            type="button"
          >
            ›
          </button>
        </div>

        <div className="lightbox-thumbnails">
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
      </div>
    </div>
  );
}

export default Lightbox;