import React, { useState, useEffect } from 'react';
import ArticleCard from '../components/ArticleCard';
import { BannerAd, SquareAd } from '../components/AdSenseAd';
import { featuredArticles, articles, categories } from '../data/mock';
import { TrendingUp, Clock, Star } from 'lucide-react';

const HomePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredArticles, setFilteredArticles] = useState(articles);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredArticles(articles);
    } else {
      setFilteredArticles(articles.filter(article => article.category === selectedCategory));
    }
  }, [selectedCategory]);

  const getLatestArticles = () => {
    return articles
      .sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate))
      .slice(0, 8);
  };

  const getTrendingArticles = () => {
    return articles
      .filter(article => ['music', 'politics', 'culture'].includes(article.category))
      .slice(0, 6);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Featured Article */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              <ArticleCard article={featuredArticles[0]} featured={true} />
            </div>
            <div className="space-y-6">
              {featuredArticles.slice(1).map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>

          {/* Banner Ad */}
          <div className="mb-12">
            <BannerAd className="w-full flex justify-center" />
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center mb-8">
            <Clock className="mr-3 text-red-600" size={24} />
            <h2 className="text-3xl font-bold text-gray-900">Latest Stories</h2>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full font-semibold text-sm transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full font-semibold text-sm transition-colors capitalize ${
                  selectedCategory === category.id
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {getLatestArticles().map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="flex items-center mb-8">
                <TrendingUp className="mr-3 text-red-600" size={24} />
                <h2 className="text-3xl font-bold text-gray-900">Trending Now</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getTrendingArticles().map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg p-6 shadow-sm mb-8">
                <div className="flex items-center mb-4">
                  <Star className="mr-2 text-yellow-500" size={20} />
                  <h3 className="text-lg font-semibold">Editor's Picks</h3>
                </div>
                <div className="space-y-4">
                  {articles.slice(0, 5).map((article, index) => (
                    <div key={article.id} className="flex items-start space-x-3">
                      <span className="text-2xl font-bold text-red-600 w-8 flex-shrink-0">
                        {index + 1}
                      </span>
                      <div>
                        <h4 className="font-medium text-sm line-clamp-2 hover:text-red-600 cursor-pointer">
                          {article.title}
                        </h4>
                        <p className="text-xs text-gray-500 mt-1">{article.author}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Square Ad in Sidebar */}
              <SquareAd className="mb-8" />

              {/* Newsletter Signup */}
              <div className="bg-black text-white rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-3">Stay in the Loop</h3>
                <p className="text-sm text-gray-300 mb-4">
                  Get the best of Beast delivered to your inbox weekly.
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-sm focus:outline-none focus:border-red-500"
                  />
                  <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded text-sm font-semibold transition-colors">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More Articles Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">More from Beast</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {filteredArticles.slice(0, 12).map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center">
            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Load More Stories
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;