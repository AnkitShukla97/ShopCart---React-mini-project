import ProductCard from "../component/ProductCard";
import useFetch from "../hooks/useFetch";
const Home = () => {
  const {
    data: products,
    loading,
    error,
  } = useFetch("https://fakestoreapi.com/products");

  return (
    <>
      <div className="py-8 h-84 bg-black flex items-center">
        <div className="container m-auto">
          <h2 className="text-5xl font-bold text-white w-96">
            Shop smarter. Live better.
          </h2>
          <p className="text-gray-300 mt-4">
            Discover thousands of products across all <br /> categories —
            electronics, fashion, and more.
          </p>
        </div>
      </div>
      <div className="container m-auto py-8">
        {loading && <p className="text-center text-lg">Loading products...</p>}
        {error && <p className="text-center text-red-500">Error: {error}</p>}
        {products && (
          <div className="flex flex-wrap gap-4 justify-center">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
