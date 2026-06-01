import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const cartCount = useSelector((state) => state.cart.items.length);

  return (
    <header className="header bg-amber-200 sticky top-0 z-50 shadow-md">
      <div className="container m-auto">
        <div className="flex items-center justify-between gap-4 w-full py-4">
          <div className="logo">
            <NavLink to="/">
              <h1 className="text-2xl font-bold text-amber-800">ShopCart</h1>
            </NavLink>
          </div>
          <NavLink to="/cart">
            <button className="bg-amber-500 hover:bg-amber-600 text-white py-2 px-4 rounded cursor-pointer transition-colors relative">
              Cart{" "}
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </NavLink>
        </div>
      </div>
    </header>
  );
};

export default Header;
