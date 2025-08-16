import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, User } from 'lucide-react';

const ArticleCard = ({ article, featured = false, className = "" }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-ZA', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      music: 'bg-purple-600',
      politics: 'bg-blue-600',
      culture: 'bg-green-600',
      entertainment: 'bg-orange-600',
      lifestyle: 'bg-pink-600'
    };
    return colors[category] || 'bg-gray-600';
  };

  if (featured) {
    return (
      <article className={`group cursor-pointer ${className}`}>
        <Link to={`/article/${article.id}`} className="block">
          <div className="relative overflow-hidden rounded-lg">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            
            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <span className={`${getCategoryColor(article.category)} text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider`}>
                {article.category}
              </span>
            </div>

            {/* Tag Badge */}
            {article.tag && (
              <div className="absolute top-4 right-4">
                <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {article.tag}
                </span>
              </div>
            )}

            {/* Content Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h2 className="text-2xl font-bold mb-2 group-hover:text-red-400 transition-colors">
                {article.title}
              </h2>
              <p className="text-gray-200 mb-4 line-clamp-2">
                {article.excerpt}
              </p>
              <div className="flex items-center space-x-4 text-sm text-gray-300">
                <div className="flex items-center space-x-1">
                  <User size={14} />
                  <span>{article.author}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock size={14} />
                  <span>{article.readTime}</span>
                </div>
                <span>{formatDate(article.publishDate)}</span>
              </div>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className={`group cursor-pointer ${className}`}>
      <Link to={`/article/${article.id}`} className="block">
        <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
          <div className="relative">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute top-3 left-3">
              <span className={`${getCategoryColor(article.category)} text-white px-2 py-1 rounded text-xs font-semibold uppercase tracking-wider`}>
                {article.category}
              </span>
            </div>
          </div>
          
          <div className="p-4">
            <h3 className="text-lg font-semibold mb-2 group-hover:text-red-600 transition-colors line-clamp-2">
              {article.title}
            </h3>
            <p className="text-gray-600 mb-3 line-clamp-2 text-sm">
              {article.excerpt}
            </p>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  <User size={12} />
                  <span>{article.author}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock size={12} />
                  <span>{article.readTime}</span>
                </div>
              </div>
              <span>{formatDate(article.publishDate)}</span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
};

export default ArticleCard;