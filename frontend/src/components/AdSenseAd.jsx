import React, { useEffect } from 'react';

// Google AdSense component for monetization
const AdSenseAd = ({ 
  client = "ca-pub-2494752003486215", 
  slot, 
  format = "auto",
  responsive = true,
  style = {},
  className = ""
}) => {
  useEffect(() => {
    try {
      if (window.adsbygoogle && window.adsbygoogle.push) {
        window.adsbygoogle.push({});
      }
    } catch (error) {
      console.error('AdSense error:', error);
    }
  }, []);

  return (
    <div className={`adsense-container ${className}`} style={style}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', ...style }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive}
      />
    </div>
  );
};

// Pre-configured ad components for different sizes
export const BannerAd = ({ className = "" }) => (
  <AdSenseAd
    slot="1234567890" // Replace with actual slot ID
    format="horizontal"
    className={`banner-ad ${className}`}
    style={{ minHeight: '90px' }}
  />
);

export const SkyscraperAd = ({ className = "" }) => (
  <AdSenseAd
    slot="0987654321" // Replace with actual slot ID
    format="vertical"
    className={`skyscraper-ad ${className}`}
    style={{ minHeight: '600px', width: '160px' }}
  />
);

export const SquareAd = ({ className = "" }) => (
  <AdSenseAd
    slot="1357902468" // Replace with actual slot ID
    format="rectangle"
    className={`square-ad ${className}`}
    style={{ minHeight: '250px', width: '300px' }}
  />
);

export const MobileAd = ({ className = "" }) => (
  <AdSenseAd
    slot="2468013579" // Replace with actual slot ID
    format="auto"
    responsive={true}
    className={`mobile-ad ${className}`}
    style={{ minHeight: '50px' }}
  />
);

export default AdSenseAd;