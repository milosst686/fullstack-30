import ProductCard from "./components/ProductCard";

const products = [
  { id: 1, name: "Keyboard", price: 49 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Monitor", price: 199 },
  { id: 4, name: "usb", price: 16 },
];

export default function App() {
  return (
    <div>
      {products.map((product) =>(

      <ProductCard name={product.name} price={product.price} id={product.id} key={product.id} />
      ))}
      
      
    </div>
  );
}