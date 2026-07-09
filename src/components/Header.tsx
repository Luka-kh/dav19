import CartDropdown from "./CartDropdown";
import avatar from "../assets/image-avatar.png";

type HeaderProps = {
  cartQuantity: number;
  isCartOpen: boolean;
  isMobileMenuOpen: boolean;
  onCartClick: () => void;
  onRemoveFromCart: () => void;
  productThumbnail: string;
  onMenuOpen: () => void;
  onMenuClose: () => void;
};

function Header({
  cartQuantity,
  isCartOpen,
  isMobileMenuOpen,
  onCartClick,
  onRemoveFromCart,
  productThumbnail,
  onMenuOpen,
  onMenuClose,
}: HeaderProps) {
  return (
    <>
      <header className="header">
        <div className="header-left">
          <button
            className="mobile-menu-button"
            onClick={onMenuOpen}
            aria-label="Open menu"
            type="button"
          >
            <MenuIcon />
          </button>

          <a href="#" className="logo">
            sneakers
          </a>

          <nav className="nav">
            <a href="#">Collections</a>
            <a href="#">Men</a>
            <a href="#" className="active">
              Women
            </a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </nav>
        </div>

        <div className="header-right">
          <button
            className="cart-button"
            onClick={onCartClick}
            aria-label="Open cart"
            type="button"
          >
            <CartIcon />

            {cartQuantity > 0 && (
              <span className="cart-badge">{cartQuantity}</span>
            )}
          </button>

          <button className="avatar-button" aria-label="User profile" type="button">
            <img src={avatar} alt="User avatar" />
          </button>

          {isCartOpen && (
            <CartDropdown
              quantity={cartQuantity}
              productThumbnail={productThumbnail}
              onRemove={onRemoveFromCart}
            />
          )}
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay">
          <aside className="mobile-menu">
            <button
              className="mobile-menu-close"
              onClick={onMenuClose}
              aria-label="Close menu"
              type="button"
            >
              ×
            </button>

            <nav className="mobile-nav">
              <a href="#">Collections</a>
              <a href="#">Men</a>
              <a href="#">Women</a>
              <a href="#">About</a>
              <a href="#">Contact</a>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}

function MenuIcon() {
  return (
    <svg width="16" height="15" viewBox="0 0 16 15" fill="none">
      <path
        d="M1 2H15M1 7.5H15M1 13H15"
        stroke="currentColor"
        strokeWidth="2.5"
      />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="22" height="20" viewBox="0 0 22 20" fill="none">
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

export default Header;