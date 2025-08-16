import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import { BannerAd } from '../components/AdSenseAd';
import { articles, categories } from '../data/mock';
import { Filter, Clock, TrendingUp } from 'lucide-react';

const CategoryPage = () => {
  const { category } = useParams();
  const [sortBy, setSortBy] = useState('latest');
  const [filteredArticles, setFilteredArticles] = useState([]);

  const categoryInfo = categories.find(cat => cat.id === category);
  const categoryName = categoryInfo ? categoryInfo.name : category;

  useEffect(() => {
    let categoryArticles = articles.filter(article => article.category === category);
    
    // Sort articles based on selection
    if (sortBy === 'latest') {
      categoryArticles.sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate));
    } else if (sortBy === 'oldest') {
      categoryArticles.sort((a, b) => new Date(a.publishDate) - new Date(b.publishDate));
    }
    
    setFilteredArticles(categoryArticles);
  }, [category, sortBy]);

  const getFeaturedArticle = () => {
    return filteredArticles.find(article => article.featured) || filteredArticles[0];
  };

  const getCategoryDescription = (cat) => {
    const descriptions = {
      music: "Discover the pulse of South African music - from amapiano to hip-hop, traditional to contemporary.",
      politics: "Stay informed on South African politics, policy, and governance that shapes our nation.",
      culture: "Explore the rich tapestry of South African culture, traditions, and contemporary social movements.",
      entertainment: "Your source for South African entertainment news, celebrity updates, and industry insights.",
      lifestyle: "Living the South African dream - from food and fashion to travel and wellness."
    };
    return descriptions[cat] || "Explore the latest stories and insights.";
  };

  const getCategoryIcon = (cat) => {
    switch(cat) {
      case 'music': return '🎵';
      case 'politics': return '🏛️';
      case 'culture': return '✨';
      case 'entertainment': return '🎭';
      case 'lifestyle': return '🌟';
      default: return '📰';
    }
  };

  if (!categoryInfo) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Category not found</h1>
          <p className="text-gray-600 mt-2">The category you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Category Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">{getCategoryIcon(category)}</div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{categoryName}</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {getCategoryDescription(category)}
            </p>
          </div>

          {/* Filter and Sort */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <Filter size={20} className="text-gray-400" />
              <span className="text-gray-700 font-medium">
                {filteredArticles.length} articles in {categoryName}
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-gray-700 text-sm">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:border-red-500"
              >
                <option value="latest">Latest</option>
                <option value="oldest">Oldest</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {getFeaturedArticle() && (
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center mb-6">
              <TrendingUp className="mr-2 text-red-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-900">Featured in {categoryName}</h2>
            </div>
            <ArticleCard article={getFeaturedArticle()} featured={true} />
          </div>
        </section>
      )}

      {/* Banner Ad */}
      <section className="bg-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BannerAd />
        </div>
      </section>

      {/* Articles Grid */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center mb-8">
            <Clock className="mr-2 text-red-600" size={24} />
            <h2 className="text-2xl font-bold text-gray-900">Latest in {categoryName}</h2>
          </div>

          {filteredArticles.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
                {filteredArticles.slice(1).map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>

              {/* Load More Button */}
              <div className="text-center">
                <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                  Load More {categoryName} Stories
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
              <p className="text-gray-600">
                We're working on bringing you more {categoryName.toLowerCase()} content soon.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default CategoryPage;