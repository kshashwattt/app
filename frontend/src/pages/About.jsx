import React from 'react';
import { Award, Heart, Globe, Users } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const About = () => {
  return (
    <div className="min-h-screen pt-28 pb-20 px-4">
      {/* Hero */}
      <section className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100">
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our Sweet Story
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed">
            From humble beginnings to serving sweet lovers worldwide, discover the passion behind every confection.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.pexels.com/photos/6161669/pexels-photo-6161669.jpeg"
                alt="Traditional sweets"
                className="w-full h-96 object-cover rounded-2xl shadow-xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900" style={{ fontFamily: 'Playfair Display, serif' }}>
                Our Mission
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                At SweetHeaven, we believe in preserving traditional recipes while embracing modern innovation. Our mission is to bring the world's finest confections to your table, celebrating cultural diversity through the universal language of sweetness.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Every product is carefully selected from artisan makers who share our commitment to quality, authenticity, and sustainable practices. We work directly with local confectioners across continents to ensure every bite tells a story.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Our Values
            </h2>
            <p className="text-gray-600 text-lg">The principles that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-amber-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <CardContent className="p-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Quality First</h3>
                <p className="text-gray-600">
                  Only premium ingredients and authentic recipes make it to our collection.
                </p>
              </CardContent>
            </Card>
            <Card className="border-amber-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <CardContent className="p-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Made with Love</h3>
                <p className="text-gray-600">
                  Every sweet is crafted with care and attention to traditional methods.
                </p>
              </CardContent>
            </Card>
            <Card className="border-amber-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <CardContent className="p-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Global Reach</h3>
                <p className="text-gray-600">
                  Bringing the world's best confections to customers everywhere.
                </p>
              </CardContent>
            </Card>
            <Card className="border-amber-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <CardContent className="p-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Community</h3>
                <p className="text-gray-600">
                  Supporting local artisans and building lasting relationships.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 order-2 md:order-1">
              <h2 className="text-4xl font-bold text-gray-900" style={{ fontFamily: 'Playfair Display, serif' }}>
                The Journey
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                Founded in 2020, SweetHeaven began with a simple dream: to share the authentic taste of traditional sweets with the world. What started as a small family business has grown into a global platform connecting confectionery artisans with sweet lovers everywhere.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Today, we work with over 50 master confectioners across 15 countries, from traditional Indian mithai makers to French patissiers, Turkish baklava specialists to Belgian chocolatiers. Each partnership is built on mutual respect and a shared passion for preserving culinary heritage.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-6">
                <div className="text-center">
                  <p className="text-4xl font-bold text-amber-600">50+</p>
                  <p className="text-gray-600 mt-2">Artisan Partners</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-amber-600">15</p>
                  <p className="text-gray-600 mt-2">Countries</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-amber-600">10K+</p>
                  <p className="text-gray-600 mt-2">Happy Customers</p>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="https://images.pexels.com/photos/2014693/pexels-photo-2014693.jpeg"
                alt="Artisan sweets"
                className="w-full h-96 object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-20 px-4 bg-gradient-to-r from-amber-100 to-orange-100">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-bold text-gray-900" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our Commitment to You
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            We promise authenticity in every bite, freshness in every delivery, and excellence in every interaction. Your satisfaction is our sweetest reward.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-6">
            <div className="bg-white rounded-full px-6 py-3 shadow-md">
              <p className="font-semibold text-gray-900">100% Authentic</p>
            </div>
            <div className="bg-white rounded-full px-6 py-3 shadow-md">
              <p className="font-semibold text-gray-900">Premium Quality</p>
            </div>
            <div className="bg-white rounded-full px-6 py-3 shadow-md">
              <p className="font-semibold text-gray-900">Worldwide Shipping</p>
            </div>
            <div className="bg-white rounded-full px-6 py-3 shadow-md">
              <p className="font-semibold text-gray-900">Sustainable Sourcing</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
