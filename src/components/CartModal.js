import React from 'react';

const CartModal = ({ isOpen, cartItems, removeFromCart, closeModal }) => {
  if (!isOpen) return null;

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0).toFixed(2);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96 max-h-[80vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Shopping Cart</h2>

        {cartItems.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <ul className="space-y-4">
            {cartItems.map(item => (
              <li key={item.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.title} className="w-12 h-12 object-contain" />
                  <span className="text-sm font-medium">{item.title}</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-blue-600 font-bold">${item.price}</span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-sm hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Total */}
        {cartItems.length > 0 && (
          <div className="mt-4 flex justify-between items-center font-semibold">
            <span>Total:</span>
            <span>${totalPrice}</span>
          </div>
        )}

        {/* Close button */}
        <button
          onClick={closeModal}
          className="mt-6 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default CartModal;
