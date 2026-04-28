// import React from 'react';
// import ProductCard from './ProductCard';

// const dummyData = [
//   { id: 1, category: 'Laptop', name: 'Dior Premium Laptop Bag', price: 2401, originalPrice: 10001, image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQywE_drNKiksUaVPlKu60HPC5J-_fuAEeZzK5IJ4MRfzJ-MA_FGJ_7x0vV-7YBQGcl8Ke9SChe6MrjDW9ov6AetpgFKVgsIjz9YT4SRE45UQWPr2mwriWAHMg2DVK_UF_mP_l0jBXsiA&usqp=CAc' },
//   { id: 2, category: 'Laptop', name: 'Mont Blanc Premium Laptop Case', price: 2401, originalPrice: 10001, image: 'https://sunglassic.com/cdn/shop/files/preview_images/FrancisSilverBlackRectangleSunglasses_1_1.jpg?v=1744788543&width=1000' },
//   { id: 3, category: 'Laptop', name: 'Puma Premium Crossbody Watch', price: 851, originalPrice: 10001, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8pafV04OVQbmAbZwpUdwf2Yj9sYHTdE-e6A&s' },
//   { id: 4, category: 'Laptop', name: 'Benling Premium Backpack', price: 2101, originalPrice: 10001, image: 'https://www.chokore.com/cdn/shop/files/CHKSM_28_1.jpg?v=1711109272' },
//   { id: 5, category: 'Laptop', name: 'HP Spectre x360', price: 95000, originalPrice: 120000, image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQq9b2ef0d2txfLNltF4o3ZShS5bWpb-Fx2v-_C-07TK_goIXZU-083ureoqm9xjZ79fqieCTBGCBucJfE1Nk9l-70JpeeSoLTQhEhqECth5JMJlwQokbiO1FruC5jiRZS3gkxRhQ&usqp=CAc' },
//   { id: 6, category: 'Watch', name: 'Rolex Oyster Perpetual', price: 5500, originalPrice: 15000, image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQ6wPIgDfn_8n2h1taW5Gec90_fQZOF6R_Kq2WACyqwNvK5-ixgWAp_YDOQ8x-IoR4LQOlYUnKC27afqJRUHyPr7L7lfrHZ4cb6XIjORMjiJgC8SzMDRIg_mJh0Tncg78EpF7FQqg&usqp=CAc' },
//   { id: 7, category: 'Watch', name: 'HP Spectre x360', price: 95000, originalPrice: 120000, image: 'https://m.media-amazon.com/images/I/61-vRq2ulOL._SX679_.jpg' },
//   { id: 8, category: 'Watch', name: 'Rolex Oyster Perpetual', price: 5500, originalPrice: 15000, image: 'https://www.titan.co.in/on/demandware.static/-/Sites-titan-master-catalog/default/dw051612ee/images/Titan/Catalog/1825KM03_1.jpg' },
// ];

// const ProductGrid = ({ activeCategory }) => {
//   const filteredProducts = activeCategory === 'All' 
//     ? dummyData 
//     : dummyData.filter(p => p.category === activeCategory);

//   return (
//     <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
//       {filteredProducts.map(product => (
//         <ProductCard key={product.id} product={product} />
//       ))}
//     </div>
//   );
// };

// export default ProductGrid;