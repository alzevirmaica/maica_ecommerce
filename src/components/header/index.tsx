import { Link } from "react-router-dom";
import { FaCat } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { useContext } from "react";
import { CartContext } from "../../contexts/CartContext";

export function Header() {
  const { cartAmount } = useContext(CartContext);
  return (
    <header className="w-full pr-1 py-5 bg-slate-200">
      <nav className="w-full max-w-7xl flex items-center justify-between px-4 mx-auto">
        <div className="flex justify-center items-center gap-2">
          <FaCat size={35} />
          <Link
            className="font-bold text-xl md:text-3xl mt-1 border-none"
            to="/"
          >
            Maicá PetShop
          </Link>
        </div>
        <Link className="relative" to="/cart">
          <FiShoppingCart size={24} color="#121212" />

          {cartAmount > 0 && (
            <span className="absolute -top-3 -right-3 px-2.5 bg-sky-500 rounded-full w-6 h-6 flex items-center justify-center text-white text-xs">
              {cartAmount}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
}
