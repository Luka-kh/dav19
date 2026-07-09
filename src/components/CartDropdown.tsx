type CartDropdownProps = {
  quantity: number;
  productThumbnail: string;
  onRemove: () => void;
};

const PRICE = 125;

function CartDropdown({
  quantity,
  productThumbnail,
  onRemove,
}: CartDropdownProps) {
  const total = PRICE * quantity;

  return (
    <div className="cart-dropdown">
      <div className="cart-title">Cart</div>

      {quantity === 0 ? (
        <div className="empty-cart">Your cart is empty.</div>
      ) : (
        <div className="cart-content">
          <div className="cart-item">
            <img
              className="cart-product-image"
              src={productThumbnail}
              alt="Fall Limited Edition Sneakers"
            />

            <div className="cart-item-info">
              <p>Fall Limited Edition Sneakers</p>
              <span>
                ${PRICE.toFixed(2)} x {quantity}{" "}
                <strong>${total.toFixed(2)}</strong>
              </span>
            </div>

            <button
              className="delete-button"
              onClick={onRemove}
              aria-label="Remove item"
              type="button"
            >
              <TrashIcon />
            </button>
          </div>

          <button className="checkout-button" type="button">
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}

function TrashIcon() {
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
      <path
        d="M0 2.625H14M5.25 0.875H8.75M1.75 4.375L2.625 14C2.625 14.4641 2.80937 14.9092 3.13756 15.2374C3.46575 15.5656 3.91087 15.75 4.375 15.75H9.625C10.0891 15.75 10.5342 15.5656 10.8624 15.2374C11.1906 14.9092 11.375 14.4641 11.375 14L12.25 4.375"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default CartDropdown;