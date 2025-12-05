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
      <h2>{props.product.name}</h2>  //Product prop
      {props.children}               // Prop for additional information
      <p>Price: ${props.product.price}</p> //Prop to show price for product

      {props.showDescription && (<p>{props.product.description}</p>)}   //prop to show product description
      
      {props.showStockStatus && (<p>{props.product.inStock ? 'In Stock' : 'Out of Stock'}</p>)} //prop to show product in stock or out of stock
      
      {props.onAddToCart && (<button onClick={() => props.onAddToCart!(props.product.id)}>Throw it in the bag</button>)} //prop to add product to cart
    </div>
  );
};
export default ProductDisplay;
