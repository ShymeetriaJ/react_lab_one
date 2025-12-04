import React from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl?: string;
  inStock: boolean;
}
export interface ProductDisplayProps {
  product: Product;
  showDescription?: boolean;
  showStockStatus?: boolean;
  onAddToCart?: (productId: string) => void;
  children?: React.ReactNode;
}
const ProductDisplay = (props: ProductDisplayProps) => {
  return (
    <div className='product-display'>
      <h2>{props.product.name}</h2>
      {props.children}
      <p>Price: ${props.product.price}</p>

      {props.showDescription && (<p>{props.product.description}</p>)}
      
      {props.showStockStatus && (<p>{props.product.inStock ? 'In Stock' : 'Out of Stock'}</p>)}
      
      {props.onAddToCart && (<button onClick={() => props.onAddToCart!(props.product.id)}>Throw it in the bag</button>)}
    </div>
  );
};
export default ProductDisplay;
