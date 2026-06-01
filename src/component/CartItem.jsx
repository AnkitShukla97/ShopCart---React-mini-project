const CartItem = ({ item, onIncrease, onDecrease, onRemove }) => {
  return (
    <div
      key={item.id}
      className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4 items-start"
    >
      <div className="w-20 h-20 bg-gray-50 rounded-lg flex items-center justify-center shrink-0">
        <img
          src={item.image}
          alt={item.title}
          className="w-14 h-14 object-contain"
        />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
          {item.category}
        </p>
        <p className="text-sm font-medium text-gray-900 leading-snug line-clamp-2 mb-3">
          {item.title}
        </p>

        <div className="flex items-center gap-3">
          <button
            onClick={onDecrease}
            className="w-7 h-7 rounded-md bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 font-bold text-sm transition-colors"
          >
            −
          </button>
          <span className="text-sm font-semibold text-gray-900 w-5 text-center">
            {item.qty}
          </span>
          <button
            onClick={onIncrease}
            className="w-7 h-7 rounded-md bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 font-bold text-sm transition-colors"
          >
            +
          </button>
          <button
            onClick={onRemove}
            className=" text-xs text-red-400 hover:text-red-600 transition-colors cursor-pointer"
          >
            Remove
          </button>
        </div>
      </div>

      <div className="text-right shrink-0">
        <p className="text-base font-bold text-gray-900">
          ${item.price * item.qty}
        </p>
        {item.qty > 1 && (
          <p className="text-xs text-gray-400 mt-1">${item.price} each</p>
        )}
      </div>
    </div>
  );
};

export default CartItem;
