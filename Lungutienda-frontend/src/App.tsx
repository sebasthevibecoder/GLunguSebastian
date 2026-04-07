import { useState, useEffect } from 'react';
import type { Product } from './types.js';


function App() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/products')
      .then((res) => res.json())
      .then(setProducts)
      .catch((error) => console.error("Error:", error));
  }, []);

  return (
    <div>
      <h1>Tienda Online</h1>
      <h2> Viva Frank!</h2>
      <p>Productos cargados: {products.length} </p>
    </div>
  )
}

export default App
