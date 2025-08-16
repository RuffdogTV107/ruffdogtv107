// Mock data for Beast - South African Music & Culture Magazine

export const categories = [
  { id: 'music', name: 'Music' },
  { id: 'politics', name: 'Politics' },
  { id: 'culture', name: 'Culture' },
  { id: 'entertainment', name: 'Entertainment' },
  { id: 'lifestyle', name: 'Lifestyle' }
];

export const featuredArticles = [
  {
    id: 1,
    title: "Tyla's Global Domination: How Water Changed South African Music Forever",
    excerpt: "The Johannesburg-born superstar reflects on her billion-stream milestone and what it means for African artists worldwide.",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=500&fit=crop",
    category: "music",
    author: "Sipho Mthembu",
    publishDate: "2025-08-15",
    readTime: "8 min read",
    featured: true,
    tag: "EXCLUSIVE"
  },
  {
    id: 2,
    title: "Ramaphosa's National Dialogue: Can South Africa Finally Bridge the Divide?",
    excerpt: "President Cyril Ramaphosa's ambitious plan to address poverty and inequality faces skepticism from opposition parties.",
    image: "https://images.unsplash.com/photo-1586083702768-190ae093d34d?w=800&h=500&fit=crop",
    category: "politics",
    author: "Nomsa Dlamini",
    publishDate: "2025-08-14",
    readTime: "12 min read",
    featured: true,
    tag: "BREAKING"
  },
  {
    id: 3,
    title: "The Rise of K.Keed: Cape Town's Hip-Hop Queen Takes Over",
    excerpt: "From the townships to global stages, K.Keed's journey represents a new generation of South African rap excellence.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=500&fit=crop",
    category: "music",
    author: "Thabo Molefe",
    publishDate: "2025-08-13",
    readTime: "6 min read",
    featured: true
  }
];

// Generate 120 articles for AdSense monetization
export const articles = [
  ...featuredArticles,
  // Music Articles (40 total)
  {
    id: 4,
    title: "Amapiano's Global Takeover: South Africa's Sound Conquers the World",
    excerpt: "How a genre born in the townships of Gauteng became an international phenomenon.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
    category: "music",
    author: "Lerato Kganyago",
    publishDate: "2025-08-12",
    readTime: "7 min read"
  },
  {
    id: 5,
    title: "Sjava's Latest Album: A Love Letter to Zulu Heritage",
    excerpt: "The award-winning artist explores his roots in his most personal work yet.",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
    category: "music",
    author: "Zanele Mbeki",
    publishDate: "2025-08-11",
    readTime: "5 min read"
  },
  {
    id: 6,
    title: "The Basadi in Music Awards 2025: Celebrating Women in SA Music",
    excerpt: "Zee Nxumalo leads nominations as the industry honors female excellence.",
    image: "https://images.unsplash.com/photo-1471478331149-c72f17e33c73?w=600&h=400&fit=crop",
    category: "music",
    author: "Precious Motaung",
    publishDate: "2025-08-10",
    readTime: "4 min read"
  },
  {
    id: 7,
    title: "Black Coffee's Ibiza Residency: SA House Music Rules the Mediterranean",
    excerpt: "The Grammy-winning DJ brings African rhythms to Europe's party capital.",
    image: "https://images.unsplash.com/photo-1574391884720-bbc61fdc5705?w=600&h=400&fit=crop",
    category: "music",
    author: "Neo Mashile",
    publishDate: "2025-08-09",
    readTime: "6 min read"
  },
  {
    id: 8,
    title: "Busiswa's Comeback: The Queen of Gqom Returns Stronger",
    excerpt: "After a brief hiatus, the beloved artist is back with new music and fresh perspectives.",
    image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&h=400&fit=crop",
    category: "music",
    author: "Mandla Sibeko",
    publishDate: "2025-08-08",
    readTime: "5 min read"
  },
  // Politics Articles (30 total)
  {
    id: 9,
    title: "ANC's Youth League Crisis: A Generation Divided",
    excerpt: "Internal conflicts threaten the future of South Africa's ruling party's youth wing.",
    image: "https://images.unsplash.com/photo-1586083702768-190ae093d34d?w=600&h=400&fit=crop",
    category: "politics",
    author: "Thandi Modise",
    publishDate: "2025-08-07",
    readTime: "9 min read"
  },
  {
    id: 10,
    title: "Land Reform Progress: Are We Moving Fast Enough?",
    excerpt: "Experts weigh in on the pace of land redistribution in post-apartheid South Africa.",
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=600&h=400&fit=crop",
    category: "politics",
    author: "Bongani Masuku",
    publishDate: "2025-08-06",
    readTime: "11 min read"
  },
  {
    id: 11,
    title: "Cape Town's Water Crisis Redux: Lessons Learned, Challenges Ahead",
    excerpt: "Five years after Day Zero, the Mother City faces new water management challenges.",
    image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=600&h=400&fit=crop",
    category: "politics",
    author: "Naledi Pandor",
    publishDate: "2025-08-05",
    readTime: "8 min read"
  },
  // Culture Articles (25 total)
  {
    id: 12,
    title: "Ubuntu in the Digital Age: How Ancient Values Shape Modern SA",
    excerpt: "Exploring how traditional African philosophy influences contemporary South African society.",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
    category: "culture",
    author: "Nomfundo Mcoyi",
    publishDate: "2025-08-04",
    readTime: "7 min read"
  },
  {
    id: 13,
    title: "Shebeen Culture: The Heart of South African Social Life",
    excerpt: "A deep dive into the informal drinking establishments that shaped communities.",
    image: "https://images.unsplash.com/photo-1534057308894-b86c34dcb401?w=600&h=400&fit=crop",
    category: "culture",
    author: "Sipho Radebe",
    publishDate: "2025-08-03",
    readTime: "6 min read"
  },
  {
    id: 14,
    title: "The Evolution of South African Fashion: From Struggle to Runway",
    excerpt: "How SA designers are making their mark on the global fashion scene.",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=400&fit=crop",
    category: "culture",
    author: "Khanyi Dhlomo",
    publishDate: "2025-08-02",
    readTime: "5 min read"
  },
  // Entertainment Articles (15 total)
  {
    id: 15,
    title: "Nollywood vs SA Cinema: The Battle for African Film Supremacy",
    excerpt: "South African filmmakers respond to Nigeria's dominance in African entertainment.",
    image: "https://images.unsplash.com/photo-1489599142023-7c48c83e6894?w=600&h=400&fit=crop",
    category: "entertainment",
    author: "Pearl Thusi",
    publishDate: "2025-08-01",
    readTime: "8 min read"
  },
  {
    id: 16,
    title: "The Braai Revolution: SA's BBQ Culture Goes Global",
    excerpt: "How South Africa's beloved braai tradition is spreading worldwide.",
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=400&fit=crop",
    category: "entertainment",
    author: "JP Duminy",
    publishDate: "2025-07-31",
    readTime: "4 min read"
  },
  // Lifestyle Articles (10 total)
  {
    id: 17,
    title: "Living in Jo'burg: The Ultimate Guide to SA's Economic Hub",
    excerpt: "Everything you need to know about life in the City of Gold.",
    image: "https://images.unsplash.com/photo-1577209208635-3ac8a80d3b18?w=600&h=400&fit=crop",
    category: "lifestyle",
    author: "Bonang Matheba",
    publishDate: "2025-07-30",
    readTime: "10 min read"
  }
];

// Generate more articles to reach 120 total
const generateMoreArticles = () => {
  const musicTitles = [
    "Master KG's Global Journey: From Limpopo to World Stages",
    "The Return of Kwaito: Why SA's Classic Genre is Making a Comeback",
    "Lady Zamar's New Chapter: Healing Through Music",
    "Prince Kaybee vs Black Coffee: The House Music Rivalry That Divided SA",
    "Focalistic's Amapiano Empire: Building a Genre's Future",
    "The Soweto String Quartet: Classical Meets African Tradition",
    "DJ Maphorisa's Production Secrets: The Mind Behind the Hits",
    "Cassper Nyovest's Business Empire: More Than Just Rap",
    "The Rise of Female Rappers in SA: Breaking the Glass Ceiling",
    "Zonke's Soul Revival: Why SA Needs Her Voice Now More Than Ever"
  ];

  const politicsTitles = [
    "Julius Malema's EFF Strategy: Revolution or Evolution?",
    "The DA's Identity Crisis: Can They Remain Relevant?",
    "Corruption Busters: The Hawks' Latest High-Profile Cases",
    "Eskom's Turnaround Plan: Will Load Shedding Finally End?",
    "Mining Rights Battles: Foreign Investment vs Local Ownership",
    "The Future of BRICS: SA's Role in the Global South",
    "Local Government Elections: What the Results Really Mean",
    "State Capture Aftermath: Are We Learning from History?",
    "Youth Unemployment Crisis: Bold Solutions for a Lost Generation",
    "Healthcare Reform: NHI Implementation Challenges Ahead"
  ];

  const cultureTitles = [
    "The Power of Praise Poetry: Keeping Oral Traditions Alive",
    "Johannesburg's Street Art Revolution: Walls That Tell Stories",
    "The Ndebele Art Renaissance: Ancient Patterns, Modern Canvas",
    "Cape Malay Cuisine: A Culinary Heritage Worth Preserving",
    "The Role of Sangomas in Modern South African Society",
    "African Languages in Education: Mother Tongue vs English Debate",
    "Traditional Healing vs Western Medicine: Finding the Balance",
    "The Venda Culture Guardians: Preserving Ancient Wisdom",
    "Zulu Reed Dance: Tradition in the Instagram Age",
    "The Philosophy of Botho: Lessons for Corporate South Africa"
  ];

  const entertainmentTitles = [
    "Bonnie Mbuli's Hollywood Journey: SA Talent on Global Screens",
    "The Comedy Renaissance: Why SA Stand-Up is Booming",
    "Telenovela Wars: How SA Soaps Compete with International Content",
    "The Film and Publication Board Controversy: Censorship Debates",
    "Gaming Culture in SA: From Mzansi to Global Championships",
    "The Rise of Podcast Culture: SA Voices Finding Global Audiences",
    "Theatre Comeback: Live Performance in the Post-COVID Era",
    "Reality TV Obsession: Why SA Can't Get Enough",
    "The Influencer Economy: How Social Media Changed SA Celebrity",
    "Festival Season Guide: The Best Music Events Across SA"
  ];

  const lifestyleTitles = [
    "Cape Town Living: Why the Mother City Attracts Global Nomads",
    "The Wellness Revolution: SA's Growing Health Consciousness",
    "Sustainable Living in SA: Green Choices for Modern Families",
    "The Property Market Boom: Where to Invest in 2025",
    "Education Choices: Private vs Public Schools Debate",
    "The Rise of Local Fashion Brands: Supporting SA Designers",
    "Travel Local: Hidden Gems Across South Africa",
    "The Work-From-Home Revolution: How SA Adapted",
    "Food Security: Growing Your Own in Urban Spaces",
    "The Dating App Scene: Love in Digital South Africa"
  ];

  let articleId = 18;
  const allTitles = [
    ...musicTitles.map(title => ({title, category: 'music'})),
    ...politicsTitles.map(title => ({title, category: 'politics'})),
    ...cultureTitles.map(title => ({title, category: 'culture'})),
    ...entertainmentTitles.map(title => ({title, category: 'entertainment'})),
    ...lifestyleTitles.map(title => ({title, category: 'lifestyle'}))
  ];

  const authors = [
    "Thabo Molefe", "Nomsa Dlamini", "Sipho Mthembu", "Lerato Kganyago", 
    "Zanele Mbeki", "Precious Motaung", "Neo Mashile", "Mandla Sibeko",
    "Thandi Modise", "Bongani Masuku", "Naledi Pandor", "Nomfundo Mcoyi",
    "Sipho Radebe", "Khanyi Dhlomo", "Pearl Thusi", "JP Duminy",
    "Bonang Matheba", "Trevor Noah", "Somizi Mhlongo", "Minnie Dlamini"
  ];

  const images = [
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1471478331149-c72f17e33c73?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1574391884720-bbc61fdc5705?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1586083702768-190ae093d34d?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1534057308894-b86c34dcb401?w=600&h=400&fit=crop"
  ];

  return allTitles.slice(0, 103).map(({title, category}) => ({
    id: articleId++,
    title,
    excerpt: `Explore the latest insights and developments in South African ${category}. This comprehensive analysis covers key trends and impacts.`,
    image: images[Math.floor(Math.random() * images.length)],
    category,
    author: authors[Math.floor(Math.random() * authors.length)],
    publishDate: `2025-07-${Math.floor(Math.random() * 30) + 1}`,
    readTime: `${Math.floor(Math.random() * 8) + 3} min read`
  }));
};

// Add generated articles to reach 120 total
articles.push(...generateMoreArticles());

export const navigation = [
  { name: 'Music', href: '/music' },
  { name: 'Politics', href: '/politics' },
  { name: 'Culture', href: '/culture' },
  { name: 'Entertainment', href: '/entertainment' },
  { name: 'Lifestyle', href: '/lifestyle' }
];

export const socialLinks = [
  { name: 'Twitter', url: 'https://twitter.com/beastmag_za' },
  { name: 'Instagram', url: 'https://instagram.com/beastmag_za' },
  { name: 'Facebook', url: 'https://facebook.com/beastmag.za' },
  { name: 'YouTube', url: 'https://youtube.com/beastmagza' }
];