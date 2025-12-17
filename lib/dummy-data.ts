export interface Startup {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  pitch: string;
  author: {
    id: string;
    name: string;
    image: string;
  };
  _createdAt: string;
  slug: string;
}

export const dummyStartups: Startup[] = [
  {
    id: '1',
    title: 'EcoTech Solutions',
    description: 'Revolutionizing renewable energy storage with advanced battery technology',
    category: 'CleanTech',
    image: 'https://picsum.photos/800/400?random=1',
    pitch: '# EcoTech Solutions\n\nOur revolutionary battery technology uses sustainable materials to provide efficient energy storage solutions for renewable energy systems.\n\n## Key Features\n\n- Longer lifespan than traditional batteries\n- Made from sustainable materials\n- 40% more energy efficient\n- Temperature resistant\n\n## Market Opportunity\n\nThe renewable energy storage market is projected to reach $500B by 2030.',
    author: {
      id: 'user1',
      name: 'Jane Smith',
      image: 'https://picsum.photos/200/200?random=1'
    },
    _createdAt: '2025-01-15T10:00:00.000Z',
    slug: 'ecotech-solutions'
  },
  {
    id: '2',
    title: 'HealthAI',
    description: 'AI-powered health diagnostics and personalized treatment recommendations',
    category: 'Healthcare',
    image: 'https://picsum.photos/800/400?random=2',
    pitch: '# HealthAI Platform\n\nLeveraging artificial intelligence to revolutionize healthcare diagnostics and treatment planning.\n\n## Problem\n\nTraditional diagnostics are time-consuming and often inaccurate.\n\n## Solution\n\nOur AI platform analyzes patient data and provides accurate diagnostic recommendations in minutes.',
    author: {
      id: 'user2',
      name: 'John Doe',
      image: 'https://picsum.photos/200/200?random=2'
    },
    _createdAt: '2025-02-20T15:30:00.000Z',
    slug: 'health-ai'
  },
  {
    id: '3',
    title: 'FinLearn',
    description: 'Making financial education accessible and engaging for everyone',
    category: 'EdTech',
    image: 'https://picsum.photos/800/400?random=3',
    pitch: '# FinLearn\n\nDemocratizing financial education through an interactive learning platform.\n\n## Features\n\n- Interactive courses\n- Real-world simulations\n- Personalized learning paths\n- Community support\n\n## Traction\n\n- 50,000+ active users\n- 4.8/5 average rating\n- Featured in Forbes',
    author: {
      id: 'user3',
      name: 'Sarah Johnson',
      image: 'https://picsum.photos/200/200?random=3'
    },
    _createdAt: '2025-03-10T09:15:00.000Z',
    slug: 'finlearn'
  }
];

export const editorPicks = {
  select: dummyStartups.slice(0, 2)
};
