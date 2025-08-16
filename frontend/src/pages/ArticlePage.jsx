import React from 'react';
import { useParams } from 'react-router-dom';
import { Clock, User, Share2, BookmarkPlus, Facebook, Twitter, Link2 } from 'lucide-react';
import { articles } from '../data/mock';
import ArticleCard from '../components/ArticleCard';
import { BannerAd, SquareAd } from '../components/AdSenseAd';

const ArticlePage = () => {
  const { id } = useParams();
  const article = articles.find(a => a.id === parseInt(id));

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Article not found</h1>
          <p className="text-gray-600 mt-2">The article you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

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

  const getRelatedArticles = () => {
    return articles
      .filter(a => a.category === article.category && a.id !== article.id)
      .slice(0, 4);
  };

  // Mock article content
  const articleContent = `
    <p>This is the opening paragraph of the article that draws readers in with compelling information about ${article.title.toLowerCase()}.</p>
    
    <p>South Africa's cultural landscape continues to evolve, and this story represents a significant development in the ${article.category} sector. The implications of these events reach far beyond what we might initially expect.</p>
    
    <h3>Key Developments</h3>
    <p>Several important factors have contributed to this situation. Industry experts suggest that the current trends indicate a shift in how South Africans engage with ${article.category} content.</p>
    
    <p>"This represents a watershed moment for our industry," says a leading analyst. "The ripple effects will be felt across multiple sectors of the South African entertainment and cultural ecosystem."</p>
    
    <h3>Impact on the Community</h3>
    <p>The broader implications extend to local communities across South Africa. From the townships of Soweto to the suburbs of Cape Town, this development touches various aspects of daily life.</p>
    
    <p>Local artists and cultural workers have expressed mixed reactions to these changes. While some see opportunity, others worry about the potential challenges ahead.</p>
    
    <h3>Looking Forward</h3>
    <p>As we move into the future, it's clear that this story will continue to develop. The next few months will be crucial in determining the long-term impact of these events.</p>
    
    <p>Industry stakeholders are closely monitoring the situation, and further announcements are expected in the coming weeks. For now, the focus remains on understanding the full scope of these developments and their implications for South Africa's cultural landscape.</p>
  `;

  return (
    <div className="min-h-screen bg-gray-50">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Article Header */}
        <header className="mb-8">
          <div className="mb-4">
            <span className={`${getCategoryColor(article.category)} text-white px-3 py-1 rounded-full text-sm font-semibold uppercase tracking-wider`}>
              {article.category}
            </span>
            {article.tag && (
              <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider ml-2">
                {article.tag}
              </span>
            )}
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            {article.title}
          </h1>
          
          <p className="text-xl text-gray-600 mb-6 leading-relaxed">
            {article.excerpt}
          </p>
          
          <div className="flex flex-wrap items-center justify-between border-b border-gray-200 pb-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User size={18} className="text-gray-400" />
                <span className="font-medium text-gray-900">{article.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={18} className="text-gray-400" />
                <span className="text-gray-600">{article.readTime}</span>
              </div>
              <span className="text-gray-600">{formatDate(article.publishDate)}</span>
            </div>
            
            <div className="flex items-center space-x-2 mt-4 sm:mt-0">
              <button className="flex items-center space-x-1 px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                <BookmarkPlus size={16} />
                <span className="text-sm">Save</span>
              </button>
              <button className="flex items-center space-x-1 px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                <Share2 size={16} />
                <span className="text-sm">Share</span>
              </button>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="mb-8">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-96 object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Banner Ad */}
        <div className="mb-8">
          <BannerAd />
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none mb-8">
          <div dangerouslySetInnerHTML={{ __html: articleContent }} />
        </div>

        {/* Social Sharing */}
        <div className="border-t border-b border-gray-200 py-6 mb-8">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Share this article</h3>
            <div className="flex space-x-3">
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Facebook size={16} />
                <span>Facebook</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors">
                <Twitter size={16} />
                <span>Twitter</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                <Link2 size={16} />
                <span>Copy Link</span>
              </button>
            </div>
          </div>
        </div>

        {/* Author Bio */}
        <div className="bg-white rounded-lg p-6 shadow-sm mb-8">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
              <User size={24} className="text-gray-600" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">{article.author}</h4>
              <p className="text-gray-600 text-sm">
                {article.author} is a leading voice in South African {article.category}, 
                bringing years of experience and deep cultural insight to Beast's coverage. 
                Follow their work for the latest developments in the industry.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Related Articles</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {getRelatedArticles().map((relatedArticle) => (
              <ArticleCard key={relatedArticle.id} article={relatedArticle} />
            ))}
          </div>

          {/* Square Ad */}
          <div className="flex justify-center">
            <SquareAd />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ArticlePage;