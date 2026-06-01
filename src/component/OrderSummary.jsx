const OrderSummary = ({
  items,
  totalPrice,
  totalItems,
  onCheckout,
  onContinue,
}) => {
  const shipping = totalPrice >= 50 ? 0 : 5.99;
  const grandTotal = totalPrice + shipping;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-20 self-start">
      <h2 className="text-lg font-bold text-gray-900 mb-5">Order summary</h2>
      <div className="flex flex-col gap-0 mb-4">
        <SummaryRow
          label={`Subtotal (${totalItems} ${totalItems === 1 ? "item" : "items"})`}
          value={`$${totalPrice.toFixed(2)}`}
        />
        <SummaryRow
          label="Shipping"
          value={shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
          valueClass={shipping === 0 ? "text-green-600 font-semibold" : ""}
        />
        {shipping > 0 && (
          <p className="text-xs text-gray-400 pb-3 border-b border-gray-100">
            Add ${50 - totalPrice.toFixed(2)} more for free shipping
          </p>
        )}
      </div>
      <div className="flex justify-between items-center pt-3 border-t-2 border-gray-900 mb-5">
        <span className="text-base font-bold text-gray-900">Total</span>
        <span className="text-2xl font-extrabold text-orange-600">
          ${grandTotal.toFixed(2)}
        </span>
      </div>
      <div className="flex gap-2 mb-5">
        <input
          type="text"
          placeholder="Promo code"
          className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 outline-none focus:border-gray-400"
        />
        <button className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors">
          Apply
        </button>
      </div>
      <button
        onClick={onCheckout}
        className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-xl font-bold text-base transition-colors mb-2"
      >
        Proceed to checkout →
      </button>
      <button
        onClick={onContinue}
        className="w-full border border-gray-200 text-gray-500 py-3 rounded-xl text-sm hover:bg-gray-50 transition-colors"
      >
        Continue shopping
      </button>
      <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-400">
        <svg
          className="w-3 h-3"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        Secure checkout — SSL encrypted
      </div>
    </div>
  );
};

export const SummaryRow = ({ label, value, valueClass = "" }) => (
  <div className="flex justify-between items-center py-3 border-b border-gray-100 text-sm">
    <span className="text-gray-500">{label}</span>
    <span className={`font-medium text-gray-900 ${valueClass}`}>{value}</span>
  </div>
);

export default OrderSummary;
