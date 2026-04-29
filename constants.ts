
import { NewsArticle, RegionData, DevelopmentMetric } from './types';

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'na-1',
    title: 'The NYC Housing Compact: A Blueprint for Density',
    summary: 'New York’s latest planning initiative aims to unlock 800,000 new homes through transit-oriented development and zoning reform.',
    category: 'Urban',
    region: 'North America',
    date: 'Oct 14, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1496871455396-14e56815f1f4?auto=format&fit=crop&q=80&w=1200&h=675',
    author: 'Sarah Jenkins',
    readTime: '7 min',
    status: 'Published',
    content: 'The NYC Housing Compact represents a fundamental shift in how the tri-state area approaches growth. By mandating density near rail stations...'
  },
  {
    id: 'na-2',
    title: 'Revitalizing the Rust Belt: The Great Lakes Megaregion',
    summary: 'A multi-state coalition is proposing an integrated high-speed rail network to link Chicago, Detroit, and Toronto.',
    category: 'Regional',
    region: 'North America',
    date: 'Oct 13, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=1200&h=675',
    author: 'David Chen',
    readTime: '10 min',
    status: 'Published'
  },
  {
    id: '1',
    title: 'The Rise of 15-Minute Cities in Southeast Asia',
    summary: 'How Singapore and Bangkok are redefining urban mobility through hyper-local infrastructure projects.',
    category: 'Urban',
    region: 'Asia Pacific',
    date: 'Oct 12, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1200&h=675',
    author: 'Elena Vance',
    readTime: '6 min',
    status: 'Published',
    content: 'The 15-minute city concept is gaining massive traction as Southeast Asian hubs struggle with traffic congestion and environmental degradation...'
  },
  {
    id: 'na-3',
    title: 'Smart Grids in Rural Appalachia',
    summary: 'Federal grants are transforming energy distribution in remote mountain communities, enabling local solar cooperatives.',
    category: 'Rural',
    region: 'North America',
    date: 'Oct 11, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200&h=675',
    author: 'Michael Thorne',
    readTime: '5 min',
    status: 'Published'
  },
  {
    id: '2',
    title: 'Precision Agriculture: Revitalizing the Scottish Highlands',
    summary: 'Remote rural communities are leveraging satellite technology to boost crop yields and local economies.',
    category: 'Rural',
    region: 'Europe',
    date: 'Oct 11, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200&h=675',
    author: 'Marcus Thorne',
    readTime: '8 min',
    status: 'Published'
  },
  {
    id: '3',
    title: 'Pan-African High-Speed Rail: Connecting the Regions',
    summary: 'The AU’s ambitious plan to link major regional economic blocks via a multi-national railway network.',
    category: 'Regional',
    region: 'Africa',
    date: 'Oct 10, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1473872170233-0c369b0c8893?auto=format&fit=crop&q=80&w=1200&h=675',
    author: 'Zarah Abioye',
    readTime: '12 min',
    status: 'Published'
  },
  {
    id: '4',
    title: 'Vertical Forests: Milan’s Legacy in Modern Planning',
    summary: 'Architects are scaling the "Bosco Verticale" model for social housing projects in dense urban centers.',
    category: 'Urban',
    region: 'Europe',
    date: 'Oct 9, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1200&h=675',
    author: 'Giovanni Rossi',
    readTime: '5 min',
    status: 'Published'
  },
  {
    id: '5',
    title: 'Bridging the Digital Divide in the Andes',
    summary: 'Regional governments partner with satellite providers to bring broadband to remote mountain villages.',
    category: 'Regional',
    region: 'South America',
    date: 'Oct 8, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200&h=675',
    author: 'Isabella Cortez',
    readTime: '7 min',
    status: 'Published'
  }
];

export const GLOBAL_METRICS: RegionData[] = [
  { name: 'N. America', urbanizationRate: 82, infrastructureScore: 88, sustainabilityIndex: 65 },
  { name: 'Europe', urbanizationRate: 75, infrastructureScore: 92, sustainabilityIndex: 82 },
  { name: 'Asia', urbanizationRate: 51, infrastructureScore: 78, sustainabilityIndex: 60 },
  { name: 'Africa', urbanizationRate: 43, infrastructureScore: 45, sustainabilityIndex: 55 },
  { name: 'S. America', urbanizationRate: 81, infrastructureScore: 68, sustainabilityIndex: 62 },
];

export const HOUSING_TRENDS: DevelopmentMetric[] = [
  { year: 2018, value: 45, label: 'Affordable Housing Starts' },
  { year: 2019, value: 52, label: 'Affordable Housing Starts' },
  { year: 2020, value: 38, label: 'Affordable Housing Starts' },
  { year: 2021, value: 65, label: 'Affordable Housing Starts' },
  { year: 2022, value: 72, label: 'Affordable Housing Starts' },
  { year: 2023, value: 85, label: 'Affordable Housing Starts' },
];
