// The index of everything you want to understand.
// Add, rename or remove topics freely. `slug` is what you put in an article's `topics` list.
// Topics with no articles yet still appear in the index, in a lighter ink: a public to-do list.

export type Topic = { slug: string; name: string; blurb: string };

export const TOPICS: Topic[] = [
  { slug: 'markets', name: 'Markets', blurb: 'How prices form, why they move, and what investors are actually paid for.' },
  { slug: 'corporate-finance', name: 'Corporate finance', blurb: 'Valuation, capital structure, M&A and the mechanics of deals.' },
  { slug: 'company-analysis', name: 'Company analysis', blurb: 'Deep dives into single businesses: how they make money and what could break.' },
  { slug: 'economics', name: 'Economics', blurb: 'Incentives, growth, money and the long arc of prosperity.' },
  { slug: 'geopolitics', name: 'Geopolitics', blurb: 'Power, resources and the map behind the news.' },
  { slug: 'tax', name: 'Tax', blurb: 'How states raise money, and how that shapes what people and companies do.' },
  { slug: 'technology', name: 'Technology', blurb: 'Infrastructure, AI and the industries being rebuilt around them.' },
  { slug: 'code', name: 'Code', blurb: 'Learning to build things with software, one small project at a time.' },
  { slug: 'neuroscience', name: 'Neuroscience', blurb: 'The brain, attention, memory and how we learn.' },
  { slug: 'entrepreneurship', name: 'Entrepreneurship', blurb: 'Starting things with little capital and a lot of curiosity.' },
  { slug: 'branding', name: 'Branding', blurb: 'Why some names and images become worth billions.' },
  { slug: 'marketing', name: 'Marketing', blurb: 'Attention, persuasion and distribution.' },
  { slug: 'law', name: 'Law', blurb: 'The rules of the game, and who gets to write them.' },
  { slug: 'mathematics', name: 'Mathematics', blurb: 'The language underneath models, markets and physics.' },
  { slug: 'physics', name: 'Physics', blurb: 'From energy to the universe: how the world works at its base.' },
  { slug: 'biology', name: 'Biology', blurb: 'Life, evolution and the body.' },
  { slug: 'geography', name: 'Geography', blurb: 'Rivers, mountains, ports and why cities are where they are.' },
  { slug: 'engineering', name: 'Engineering', blurb: 'How big things get designed and built.' },
  { slug: 'history', name: 'History', blurb: 'What already happened, and what it rhymes with.' },
  { slug: 'philosophy', name: 'Philosophy', blurb: 'Old questions that still decide how we think.' },
  { slug: 'psychology', name: 'Psychology', blurb: 'Behaviour, bias and decision making.' },
  { slug: 'sociology', name: 'Sociology', blurb: 'Groups, status and how societies hold together.' },
  { slug: 'anthropology', name: 'Anthropology', blurb: 'Humans across cultures and time.' },
  { slug: 'literature', name: 'Literature', blurb: 'Books that changed how people see the world.' },
  { slug: 'art', name: 'Art', blurb: 'Painting, architecture, design and taste.' },
  { slug: 'music', name: 'Music', blurb: 'Sound, structure and why it moves us.' },
  { slug: 'chemistry', name: 'Chemistry', blurb: 'Matter, materials and reactions.' },
  { slug: 'linguistics', name: 'Linguistics', blurb: 'How languages work and how they shape thought.' },
  { slug: 'religion', name: 'Religion', blurb: 'Belief systems and their influence on history and culture.' },
  { slug: 'learning', name: 'Learning', blurb: 'Notes on how to study, remember and keep a commonplace book.' },
];

export const topicBySlug = (slug: string) => TOPICS.find((t) => t.slug === slug);
