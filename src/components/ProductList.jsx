// import React, { useState, useEffect } from 'react';

// const ProductList = ({ addToCart }) => {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     fetch('https://fakestoreapi.com/products')
//       .then(res => res.json())
//       .then(data => setProducts(data))
//       .catch(err => console.error('Failed to fetch products', err));
//   }, []);

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6 bg-gray-50">
//       {products.map(product => (
//         <div 
//           key={product.id} 
//           className="bg-white border rounded-lg p-4 shadow hover:shadow-lg transition duration-200 flex flex-col"
//         >
//           <img 
//             src={product.image} 
//             alt={product.title} 
//             className="w-full h-48 object-contain mb-4"
//           />
//           <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2">
//             {product.title}
//           </h3>
//           <p className="text-blue-600 font-bold mb-4">${product.price}</p>
//           <button
//             onClick={() => addToCart(product)}
//             className="mt-auto bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded transition"
//           >
//             Add to Cart
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default ProductList;


















import React, { useState, useEffect } from 'react';

const ProductList = ({ addToCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error('Failed to fetch products', err));
  }, []);

  // Generate star ratings
  const renderStars = (rate) => {
    const stars = [];
    const fullStars = Math.floor(rate);
    const halfStar = rate % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={`full-${i}`} className="text-yellow-500">★</span>);
    }
    if (halfStar) {
      stars.push(<span key="half" className="text-yellow-500">☆</span>);
    }
    while (stars.length < 5) {
      stars.push(<span key={`empty-${stars.length}`} className="text-gray-300">★</span>);
    }
    return stars;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6 bg-gray-50">
      {products.map(product => (
        <div 
          key={product.id} 
          className="bg-white border rounded-lg p-4 shadow hover:shadow-lg transition duration-200 flex flex-col"
        >
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-48 object-contain mb-4"
          />
          <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2">
            {product.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center mb-2">
            {renderStars(product.rating?.rate)}
            <span className="ml-2 text-gray-600 text-sm">
              ({product.rating?.count} reviews)
            </span>
          </div>

          <p className="text-blue-600 font-bold mb-4">${product.price}</p>
          <button
            onClick={() => addToCart(product)}
            className="mt-auto bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded transition"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;

