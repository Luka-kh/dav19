type ProductInfoProps = {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
  onAddToCart: () => void;
};

function ProductInfo({
  quantity,
  onDecrease,
  onIncrease,
  onAddToCart,
}: ProductInfoProps) {
  return (
    <section className="product-info">
      <p className="company-name">Sneaker Company</p>

      <h1>Fall Limited Edition Sneakers</h1>

      <p className="description">
        These low-profile sneakers are your perfect casual wear companion.
        Featuring a durable rubber outer sole, they’ll withstand everything the
        weather can offer.
      </p>

      <div className="price-mobile-row">
        <div className="price-row">
          <span className="current-price">$125.00</span>
          <span className="discount">50%</span>
        </div>

        <p className="old-price">$250.00</p>
      </div>

      <div className="purchase-row">
        <div className="quantity-control">
          <button onClick={onDecrease} aria-label="Decrease quantity" type="button">
            −
          </button>

          <span>{quantity}</span>

          <button onClick={onIncrease} aria-label="Increase quantity" type="button">
            +
          </button>
        </div>

        <button className="add-button" onClick={onAddToCart} type="button">
          <CartIcon />
          Add to cart
        </button>
      </div>
    </section>
  );
}

function CartIcon() {
  return (
    <svg width="18" height="16" viewBox="0 0 22 20" fill="none">
      <path
        d="M1 1H4.2L6.35 12.05C6.43 12.45 6.65 12.81 6.97 13.06C7.29 13.31 7.69 13.44 8.1 13.43H17.25C17.66 13.44 18.06 13.31 18.38 13.06C18.7 12.81 18.92 12.45 19 12.05L20.28 5.28H5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 19C9.33 19 10 18.33 10 17.5C10 16.67 9.33 16 8.5 16C7.67 16 7 16.67 7 17.5C7 18.33 7.67 19 8.5 19Z"
        fill="currentColor"
      />
      <path
        d="M17.5 19C18.33 19 19 18.33 19 17.5C19 16.67 18.33 16 17.5 16C16.67 16 16 16.67 16 17.5C16 18.33 16.67 19 17.5 19Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default ProductInfo;