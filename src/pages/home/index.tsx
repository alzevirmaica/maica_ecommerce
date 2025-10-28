import { api } from "../../services/api";
import { useEffect, useState, useContext } from "react";
import { BsCartPlus } from "react-icons/bs";
import { CartContext } from "../../contexts/CartContext";
import { Link } from "react-router-dom";

import toast from "react-hot-toast";

export interface ProductProps {
  id: number;
  title: string;
  description: string;
  price: number;
  cover: string;
}

export function Home() {
  const { addItemCart } = useContext(CartContext);
  const [products, setProducts] = useState<ProductProps[]>([]);

  useEffect(() => {
    async function getProducts() {
      try {
        const response = await api.get("/products");
        setProducts(response.data);
      } catch (error) {
        console.log(error);
      }
    }
    getProducts();
  }, []);

  function handleAddCartItem(product: ProductProps) {
    toast.success("produto adicionado no carrinho", {
      style: {
        borderRadius: 10,
        backgroundColor: "#121212",
        color: "#FFF",
      },
    });
    addItemCart(product);
  }
  return (
    <div>
      <main className="w-full max-w-7xl px-4 mx-auto">
        <h1 className="font-bold text-2xl mb-4 mt-10 text-center">
          Produtos em alta
        </h1>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-5">
          {products.map((product) => (
            <section key={product.id} className="w-full cursor-pointer">
              <Link to={`/detail/${product.id}`}>
                <img src={product.cover} alt={product.title} />
                <p className="font-medium mt-1 mb-1">{product.title}</p>
              </Link>
              <div className="flex gap-3 items-center">
                <strong className="text-zinc-700/90 text-center">
                  {product.price}
                </strong>
                <button
                  onClick={() => handleAddCartItem(product)}
                  className="bg-zinc-900 p-1 rounded cursor-pointer"
                >
                  <BsCartPlus size={20} color="#FFF" />
                </button>
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
