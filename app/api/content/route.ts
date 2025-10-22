import { NextRequest, NextResponse } from 'next/server'

interface ContentCard {
  id: string
  title: string
  description: string
  category: string
  imageUrl: string
  source: string
  tags: string[]
}

// Simulated content database with diverse topics
const contentDatabase: Record<string, ContentCard[]> = {
  Technology: [
    {
      id: 'tech-1',
      title: 'The Future of Quantum Computing',
      description: 'Explore how quantum computers are revolutionizing data processing and encryption. Learn about the latest breakthroughs in quantum supremacy and practical applications.',
      category: 'Technology',
      imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800',
      source: 'TechCrunch',
      tags: ['quantum', 'computing', 'innovation'],
    },
    {
      id: 'tech-2',
      title: 'AI Ethics: Building Responsible Systems',
      description: 'A deep dive into the ethical considerations of artificial intelligence development and deployment in modern society.',
      category: 'Technology',
      imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
      source: 'MIT Tech Review',
      tags: ['AI', 'ethics', 'future'],
    },
    {
      id: 'tech-3',
      title: 'Web3 and the Decentralized Internet',
      description: 'Understanding blockchain technology and how Web3 is reshaping our digital infrastructure and online interactions.',
      category: 'Technology',
      imageUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
      source: 'Wired',
      tags: ['web3', 'blockchain', 'crypto'],
    },
  ],
  Science: [
    {
      id: 'sci-1',
      title: 'CRISPR: Gene Editing Revolution',
      description: 'How CRISPR technology is transforming medicine and opening new possibilities for treating genetic diseases.',
      category: 'Science',
      imageUrl: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800',
      source: 'Nature',
      tags: ['genetics', 'medicine', 'biotech'],
    },
    {
      id: 'sci-2',
      title: 'Climate Change Solutions',
      description: 'Innovative approaches to combating climate change through renewable energy and carbon capture technologies.',
      category: 'Science',
      imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800',
      source: 'Scientific American',
      tags: ['climate', 'environment', 'sustainability'],
    },
  ],
  Business: [
    {
      id: 'biz-1',
      title: 'The Rise of Remote Work Culture',
      description: 'How companies are adapting to permanent remote work and the tools that make distributed teams successful.',
      category: 'Business',
      imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
      source: 'Harvard Business Review',
      tags: ['remote', 'productivity', 'culture'],
    },
    {
      id: 'biz-2',
      title: 'Startup Funding in 2024',
      description: 'Navigate the venture capital landscape and learn strategies for securing funding in a competitive market.',
      category: 'Business',
      imageUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800',
      source: 'Forbes',
      tags: ['startups', 'funding', 'vc'],
    },
  ],
  Design: [
    {
      id: 'des-1',
      title: 'Minimalist Design Principles',
      description: 'Master the art of less-is-more design with modern minimalist principles that create powerful visual impact.',
      category: 'Design',
      imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
      source: 'Design Milk',
      tags: ['minimalism', 'UI', 'aesthetics'],
    },
    {
      id: 'des-2',
      title: 'Color Theory for Digital Products',
      description: 'Understanding how color psychology influences user behavior and creates memorable brand experiences.',
      category: 'Design',
      imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800',
      source: 'Smashing Magazine',
      tags: ['color', 'branding', 'psychology'],
    },
  ],
  Health: [
    {
      id: 'health-1',
      title: 'Mental Health in the Digital Age',
      description: 'Strategies for maintaining mental wellness while navigating social media and constant connectivity.',
      category: 'Health',
      imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800',
      source: 'Psychology Today',
      tags: ['mentalhealth', 'wellness', 'balance'],
    },
    {
      id: 'health-2',
      title: 'Nutrition Science Breakthroughs',
      description: 'Latest research on gut health, personalized nutrition, and the microbiome\'s role in overall wellness.',
      category: 'Health',
      imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800',
      source: 'Healthline',
      tags: ['nutrition', 'wellness', 'science'],
    },
  ],
  Fitness: [
    {
      id: 'fit-1',
      title: 'High-Intensity Interval Training Guide',
      description: 'Maximize your workout efficiency with HIIT routines that burn fat and build strength in minimal time.',
      category: 'Fitness',
      imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800',
      source: 'Men\'s Health',
      tags: ['HIIT', 'workout', 'training'],
    },
  ],
  Travel: [
    {
      id: 'travel-1',
      title: 'Hidden Gems of Southeast Asia',
      description: 'Discover off-the-beaten-path destinations that offer authentic cultural experiences away from tourist crowds.',
      category: 'Travel',
      imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
      source: 'Lonely Planet',
      tags: ['adventure', 'asia', 'culture'],
    },
    {
      id: 'travel-2',
      title: 'Sustainable Travel Tips',
      description: 'How to explore the world while minimizing your environmental impact and supporting local communities.',
      category: 'Travel',
      imageUrl: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800',
      source: 'National Geographic',
      tags: ['sustainable', 'ecotourism', 'responsible'],
    },
  ],
  Food: [
    {
      id: 'food-1',
      title: 'Plant-Based Cooking Masterclass',
      description: 'Delicious vegan recipes that prove plant-based meals can be incredibly flavorful and satisfying.',
      category: 'Food',
      imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800',
      source: 'Bon Appétit',
      tags: ['vegan', 'recipes', 'plantbased'],
    },
  ],
  Fashion: [
    {
      id: 'fashion-1',
      title: 'Sustainable Fashion Movement',
      description: 'How eco-conscious brands are revolutionizing the fashion industry with ethical and sustainable practices.',
      category: 'Fashion',
      imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800',
      source: 'Vogue',
      tags: ['sustainable', 'ethical', 'trends'],
    },
  ],
  Art: [
    {
      id: 'art-1',
      title: 'Digital Art Renaissance',
      description: 'Exploring NFTs and how digital artists are creating new markets and opportunities in the art world.',
      category: 'Art',
      imageUrl: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800',
      source: 'Artsy',
      tags: ['digital', 'NFT', 'contemporary'],
    },
  ],
  Music: [
    {
      id: 'music-1',
      title: 'The Evolution of Music Production',
      description: 'How AI and modern software are democratizing music creation and changing the industry landscape.',
      category: 'Music',
      imageUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800',
      source: 'Rolling Stone',
      tags: ['production', 'technology', 'innovation'],
    },
  ],
  Gaming: [
    {
      id: 'game-1',
      title: 'The Metaverse Gaming Experience',
      description: 'Virtual reality and blockchain gaming are creating immersive new worlds for players to explore.',
      category: 'Gaming',
      imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800',
      source: 'IGN',
      tags: ['VR', 'metaverse', 'gaming'],
    },
  ],
  Finance: [
    {
      id: 'fin-1',
      title: 'Personal Finance for Millennials',
      description: 'Smart strategies for saving, investing, and building wealth in today\'s economic landscape.',
      category: 'Finance',
      imageUrl: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800',
      source: 'Bloomberg',
      tags: ['investing', 'savings', 'wealth'],
    },
  ],
  Marketing: [
    {
      id: 'market-1',
      title: 'Content Marketing Strategy 2024',
      description: 'Building authentic brand connections through storytelling and value-driven content creation.',
      category: 'Marketing',
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      source: 'HubSpot',
      tags: ['content', 'strategy', 'branding'],
    },
  ],
  Education: [
    {
      id: 'edu-1',
      title: 'The Future of Online Learning',
      description: 'How ed-tech platforms are making quality education accessible to learners worldwide.',
      category: 'Education',
      imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
      source: 'EdSurge',
      tags: ['edtech', 'learning', 'innovation'],
    },
  ],
  Environment: [
    {
      id: 'env-1',
      title: 'Ocean Conservation Efforts',
      description: 'Innovative projects working to protect marine life and restore damaged ocean ecosystems.',
      category: 'Environment',
      imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
      source: 'Oceana',
      tags: ['ocean', 'conservation', 'marine'],
    },
  ],
  Entertainment: [
    {
      id: 'ent-1',
      title: 'Streaming Wars: What\'s Next',
      description: 'The evolution of entertainment platforms and how they\'re competing for viewer attention.',
      category: 'Entertainment',
      imageUrl: 'https://images.unsplash.com/photo-1574267432644-f00f4a5e80cd?w=800',
      source: 'Variety',
      tags: ['streaming', 'media', 'content'],
    },
  ],
}

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array]
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]]
  }
  return newArray
}

export async function POST(request: NextRequest) {
  try {
    const { interests } = await request.json()

    if (!interests || !Array.isArray(interests) || interests.length === 0) {
      return NextResponse.json({ error: 'Interests are required' }, { status: 400 })
    }

    // Gather content from user's interests
    let relevantContent: ContentCard[] = []
    interests.forEach((interest: string) => {
      if (contentDatabase[interest]) {
        relevantContent = [...relevantContent, ...contentDatabase[interest]]
      }
    })

    // If we have relevant content, shuffle and return
    if (relevantContent.length > 0) {
      const shuffled = shuffleArray(relevantContent)
      return NextResponse.json({ cards: shuffled })
    }

    // Fallback: return some random content from all categories
    const allContent = Object.values(contentDatabase).flat()
    const shuffled = shuffleArray(allContent).slice(0, 10)

    return NextResponse.json({ cards: shuffled })
  } catch (error) {
    console.error('Error generating content:', error)
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    )
  }
}
