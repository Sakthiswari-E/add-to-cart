import React from 'react';

const Navbar = ({ cartCount, openModal }) => {
  return (
    <nav className="bg-blue-500 p-4 text-white flex justify-between items-center">
      {/* Logo */}
      <div className="flex items-center gap-4">
        <img
          src="https://s3.amazonaws.com/cdn-test.logojoy.com/assets/inspiration/new/28.png"
          alt="Logo"
          className="w-24 h-auto"
        />
      </div>

      {/* Cart Button */}
      <button
        onClick={openModal}
        className="bg-yellow-400 text-black px-6 py-3 text-lg font-semibold rounded w-40 hover:bg-yellow-500 transition"
      >
        Cart ({cartCount})
      </button>

    </nav>
  );
};

export default Navbar;
