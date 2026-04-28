

// import React, { useState } from 'react';
// import Navbar from './components/Navbar';
// import CategoryButtons from './components/CategoryButtons';
// import ProductCard from './components/ProductCard';
// import ProductModal from './components/ProductModal';
// import './App.css';

// const dummyData = [
//   { 
//     id: 1, 
//     category: 'Sunglasses', 
//     name: 'Premium Rectangle Sunglasses', 
//     price: 2401, 
//     originalPrice: 10001, 
//     image: 'https://sunglassic.com/cdn/shop/files/preview_images/FrancisSilverBlackRectangleSunglasses_1_1.jpg?v=1744788543&width=1000', 
//     gallery: [
//       'https://sunglassic.com/cdn/shop/files/preview_images/FrancisSilverBlackRectangleSunglasses_1_1.jpg?v=1744788543&width=1000', 
//       'https://m.media-amazon.com/images/I/61-vRq2ulOL._SX679_.jpg',
//       'image_link_3', // Yaha 3rd image link daalein
//       'image_link_4', // Yaha 4th image link daalein
//       'image_link_5'  // Yaha 5th image link daalein
//     ] 
//   },
//   { 
//     id: 2, 
//     category: 'Mens Watch', 
//     name: 'Rolex Oyster Perpetual', 
//     price: 5500, 
//     originalPrice: 15000, 
//     image: 'https://m.media-amazon.com/images/I/61-vRq2ulOL._SX679_.jpg', 
//     gallery: [
//       'https://m.media-amazon.com/images/I/61-vRq2ulOL._SX679_.jpg',
//       'image_link_2',
//       'image_link_3',
//       'image_link_4',
//       'image_link_5'
//     ] 
//   },
//   { 
//     id: 3, 
//     category: 'Ladies Sunglasses', 
//     name: 'Prada Luxury Shades', 
//     price: 2101, 
//     originalPrice: 10001, 
//     image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8pafV04OVQbmAbZwpUdwf2Yj9sYHTdE-e6A&s', 
//     gallery: [
//       'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8pafV04OVQbmAbZwpUdwf2Yj9sYHTdE-e6A&s',
//       'image_link_2',
//       'image_link_3',
//       'image_link_4',
//       'image_link_5'
//     ] 
//   },
//   { 
//     id: 4, 
//     category: 'Premium sunglass', 
//     name: 'Dior Gold Edition', 
//     price: 2401, 
//     originalPrice: 10001, 
//     image: 'https://www.chokore.com/cdn/shop/files/CHKSM_28_1.jpg?v=1711109272', 
//     gallery: [
//       'https://www.chokore.com/cdn/shop/files/CHKSM_28_1.jpg?v=1711109272',
//       'image_link_2',
//       'image_link_3',
//       'image_link_4',
//       'image_link_5'
//     ] 
//   },
//   { 
//     id: 5, 
//     category: 'Mens Watch', 
//     name: 'Titan Neo Classic', 
//     price: 851, 
//     originalPrice: 10001, 
//     image: 'https://www.titan.co.in/on/demandware.static/-/Sites-titan-master-catalog/default/dw051612ee/images/Titan/Catalog/1825KM03_1.jpg', 
//     gallery: [
//       'https://www.titan.co.in/on/demandware.static/-/Sites-titan-master-catalog/default/dw051612ee/images/Titan/Catalog/1825KM03_1.jpg',
//       'image_link_2',
//       'image_link_3',
//       'image_link_4',
//       'image_link_5'
//     ] 
//   },
// ];

// const App = () => {
//   const [activeCategory, setActiveCategory] = useState('All Categories');
//   const [selectedProduct, setSelectedProduct] = useState(null);

//   const filteredProducts = activeCategory === 'All Categories' 
//     ? dummyData 
//     : dummyData.filter(p => p.category === activeCategory);

//   return (
//     <div className="bg-white min-h-screen pb-20 font-sans">
//       <Navbar />
//       <CategoryButtons activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

//       <div className="text-center mt-12 mb-10 px-4">
//         <h2 className="text-4xl font-bold text-gray-900 mb-2">Trending Products</h2>
//         <p className="text-gray-500 text-sm italic">Our trends that customers love!</p>
//       </div>

//       <main className="max-w-[95%] md:max-w-[80%] mx-auto px-2">
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
//           {filteredProducts.map(product => (
//             <ProductCard 
//               key={product.id} 
//               product={product} 
//               onClick={() => setSelectedProduct(product)} 
//             />
//           ))}
//         </div>
//       </main>

//       {/* Product Detail Page (Modal) */}
//       {selectedProduct && (
//         <ProductModal 
//           product={selectedProduct} 
//           onClose={() => setSelectedProduct(null)} 
//         />
//       )}
//     </div>
//   );
// };

// export default App;

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import CategoryButtons from './components/CategoryButtons';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import './App.css';

import img1 from './assets/image1.jpeg';
import img2 from './assets/image2.jpeg';
import img3 from './assets/image3.jpeg';
import img4 from './assets/image4.png';
import myVideo from './assets/video.mp4';

const dummyData = [
  { 
    id: 1, 
    category: 'Sunglasses', 
    name: 'Premium Rectangle Sunglasses', 
    price: 2401, 
    originalPrice: 10001, 
    image: img4, // Main image set ki
    gallery: [
      img1,    // Image 1
      img2,    // Image 2
      img3,    // Image 3
      img4,    // Image 4
      myVideo  // 1 Video (5th position)
    ] 
  },
  { 
    id: 2, 
    category: 'Mens Watch', 
    name: 'Rolex Oyster Perpetual', 
    price: 5500, 
    originalPrice: 15000, 
    image: 'https://m.media-amazon.com/images/I/61-vRq2ulOL._SX679_.jpg', 
    gallery: [
      'https://m.media-amazon.com/images/I/61-vRq2ulOL._SX679_.jpg',
      'https://m.media-amazon.com/images/I/71ZpTfBCHEL._SX679_.jpg',
      'https://m.media-amazon.com/images/I/618S0y7pPEL._SX679_.jpg',
      'https://m.media-amazon.com/images/I/61t7qK6N-YL._SX679_.jpg',
      'https://www.w3schools.com/html/mov_bbb.mp4' // 1 Video
    ] 
  },
  { 
    id: 3, 
    category: 'Ladies Sunglasses', 
    name: 'Prada Luxury Shades', 
    price: 2101, 
    originalPrice: 10001, 
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8pafV04OVQbmAbZwpUdwf2Yj9sYHTdE-e6A&s', 
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8pafV04OVQbmAbZwpUdwf2Yj9sYHTdE-e6A&s',
      'https://m.media-amazon.com/images/I/51p6y-xQ9UL._SX679_.jpg',
      'https://m.media-amazon.com/images/I/51zX-J6eTFL._SX679_.jpg',
      'https://m.media-amazon.com/images/I/51GzS0F+5HL._SX679_.jpg',
      'https://www.w3schools.com/html/mov_bbb.mp4' // 1 Video
    ] 
  },
  { 
    id: 4, 
    category: 'Premium sunglass', 
    name: 'Dior Gold Edition', 
    price: 2401, 
    originalPrice: 10001, 
    image: 'https://www.chokore.com/cdn/shop/files/CHKSM_28_1.jpg?v=1711109272', 
    gallery: [
      'https://www.chokore.com/cdn/shop/files/CHKSM_28_1.jpg?v=1711109272',
      'https://m.media-amazon.com/images/I/51p6y-xQ9UL._SX679_.jpg',
      'https://m.media-amazon.com/images/I/51zX-J6eTFL._SX679_.jpg',
      'https://m.media-amazon.com/images/I/51GzS0F+5HL._SX679_.jpg',
      'https://www.w3schools.com/html/mov_bbb.mp4' // 1 Video
    ] 
  },
  { 
    id: 5, 
    category: 'Mens Watch', 
    name: 'Titan Neo Classic', 
    price: 851, 
    originalPrice: 10001, 
    image: 'https://www.titan.co.in/on/demandware.static/-/Sites-titan-master-catalog/default/dw051612ee/images/Titan/Catalog/1825KM03_1.jpg', 
    gallery: [
      'https://www.titan.co.in/on/demandware.static/-/Sites-titan-master-catalog/default/dw051612ee/images/Titan/Catalog/1825KM03_1.jpg',
      'https://m.media-amazon.com/images/I/71ZpTfBCHEL._SX679_.jpg',
      'https://m.media-amazon.com/images/I/618S0y7pPEL._SX679_.jpg',
      'https://m.media-amazon.com/images/I/61t7qK6N-YL._SX679_.jpg',
      'https://www.w3schools.com/html/mov_bbb.mp4' // 1 Video
    ] 
  },
];

const App = () => {
  const [activeCategory, setActiveCategory] = useState('All Categories');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = activeCategory === 'All Categories' 
    ? dummyData 
    : dummyData.filter(p => p.category === activeCategory);

  return (
    <div className="bg-white min-h-screen pb-20 font-sans">
      <Navbar />
      <CategoryButtons activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

      <div className="text-center mt-12 mb-10 px-4">
        <h2 className="text-4xl font-bold text-gray-900 mb-2">Trending Products</h2>
        <p className="text-gray-500 text-sm italic">Our trends that customers love!</p>
      </div>

      <main className="max-w-[95%] md:max-w-[80%] mx-auto px-2">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={() => setSelectedProduct(product)} 
            />
          ))}
        </div>
      </main>

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
};

export default App;