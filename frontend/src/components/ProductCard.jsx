import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <Card className="group overflow-hidden border-amber-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
      <Link to={`/product/${product.id}`}>
        <div className="relative overflow-hidden aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          {!product.inStock && (
            <Badge className="absolute top-3 right-3 bg-red-500 hover:bg-red-600">
              Out of Stock
            </Badge>
          )}
          {product.inStock && product.category === 'Gift Box' && (
            <Badge className="absolute top-3 right-3 bg-amber-500 hover:bg-amber-600">
              Gift Box
            </Badge>
          )}
        </div>
      </Link>
      <CardContent className="p-5">
        <div className="space-y-3">
          <div>
            <p className="text-xs text-amber-600 font-medium uppercase tracking-wider">
              {product.category}
            </p>
            <Link to={`/product/${product.id}`}>
              <h3 className="text-lg font-semibold text-gray-900 mt-1 group-hover:text-amber-600 transition-colors duration-300">
                {product.name}
              </h3>
            </Link>
          </div>
          
          <div className="flex items-center space-x-1">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(product.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">({product.reviews})</span>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div>
              <p className="text-2xl font-bold text-amber-600">
                ${product.price}
              </p>
              <p className="text-xs text-gray-500">{product.weight}</p>
            </div>
            <Button
              onClick={(e) => {
                e.preventDefault();
                onAddToCart(product);
              }}
              disabled={!product.inStock}
              className="bg-amber-600 hover:bg-amber-700 text-white transition-all duration-300 hover:scale-105"
              size="sm"
            >
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
