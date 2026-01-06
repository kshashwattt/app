import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Star, Truck, Shield, ArrowLeft, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { products } from '../data/mock';
import { toast } from '../hooks/use-toast';

const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      navigate('/shop');
    }
  }, [id, navigate]);

  if (!product) {
    return null;
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
    toast({
      title: "Added to cart!",
      description: `${quantity} ${product.name} added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link to="/shop" className="inline-flex items-center text-amber-600 hover:text-amber-700 transition-colors duration-300">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Shop
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <Card className="overflow-hidden border-amber-100">
              <div className="aspect-square relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {!product.inStock && (
                  <Badge className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-lg px-4 py-2">
                    Out of Stock
                  </Badge>
                )}
              </div>
            </Card>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge className="mb-3 bg-amber-100 text-amber-700 hover:bg-amber-200">
                {product.category}
              </Badge>
              <h1 className="text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                {product.name}
              </h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">{product.description}</p>
            </div>

            {/* Price */}
            <Card className="border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50">
              <CardContent className="p-6">
                <div className="flex items-baseline justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Price</p>
                    <p className="text-5xl font-bold text-amber-600">${product.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">Weight</p>
                    <p className="text-2xl font-semibold text-gray-900">{product.weight}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label className="text-gray-700 font-medium">Quantity:</label>
                <div className="flex items-center border-2 border-amber-200 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-amber-600 hover:bg-amber-50 transition-colors duration-300"
                    disabled={!product.inStock}
                  >
                    −
                  </button>
                  <span className="px-6 py-2 font-semibold text-gray-900 border-x-2 border-amber-200">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-amber-600 hover:bg-amber-50 transition-colors duration-300"
                    disabled={!product.inStock}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex-1 bg-amber-600 hover:bg-amber-700 text-white py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
                <Button
                  variant="outline"
                  className="border-2 border-amber-600 text-amber-600 hover:bg-amber-50 py-6 px-6 rounded-xl transition-all duration-300 hover:scale-105"
                >
                  <Heart className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Product Details */}
            <Card className="border-amber-100">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-xl font-semibold text-gray-900">Product Details</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Category</p>
                    <p className="font-semibold text-gray-900">{product.category}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Origin</p>
                    <p className="font-semibold text-gray-900">{product.origin}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Weight</p>
                    <p className="font-semibold text-gray-900">{product.weight}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Stock Status</p>
                    <p className={`font-semibold ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shipping Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="border-amber-100">
                <CardContent className="p-4 flex items-start space-x-3">
                  <div className="bg-amber-100 p-2 rounded-lg">
                    <Truck className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Free Shipping</p>
                    <p className="text-xs text-gray-600">On orders over $50</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-amber-100">
                <CardContent className="p-4 flex items-start space-x-3">
                  <div className="bg-amber-100 p-2 rounded-lg">
                    <Shield className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Quality Guaranteed</p>
                    <p className="text-xs text-gray-600">Premium ingredients</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
