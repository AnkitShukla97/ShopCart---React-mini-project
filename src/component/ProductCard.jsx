import "./ProductCard.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../Store/cartSlice";
const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const isInCart = useSelector((state) => {
    return state.cart.items.find((item) => item.id === product.id);
  });
  if (!product) return null;

  return (
    <div id={product.id} className="product-card px-2 shadow-md w-80">
      <div className="product-img relative">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-body">
        <div className="product-cat">{product.category}</div>
        <div className="product-title min-h-10">{product.title}</div>
        <div className="product-rating">
          <span className="stars">★★★★★</span>
          <span className="rating-count">({product.rating?.count})</span>
        </div>
        <div className="product-footer">
          <div>
            <span className="price">${product.price}</span>
          </div>
          <button
            className="add-btn text-amber-300"
            onClick={() => dispatch(addToCart(product))}
          >
            {isInCart ? "✔ Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
