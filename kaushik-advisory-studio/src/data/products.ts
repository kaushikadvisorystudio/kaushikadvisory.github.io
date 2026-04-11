export interface Product {
  id: string;
  name: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  status: 'Live' | 'Beta' | 'Coming Soon';
  tags: string[];
  image: string;
  images: string[];
  features: string[];
  useCases: string[];
  techStack: string[];
  liveUrl: string;
  github?: string;
  price?: string;
  bid?: string;
  endsIn?: string;
}

export const products: Product[] = [
  {
    id: 'p001',
    name: 'AI Export Strategy Suite',
    title: 'AI Export Strategy Suite',
    category: 'AI Products',
    status: 'Live',
    price: 'Free consultation',
    bid: 'N/A',
    endsIn: 'Ongoing',
    description: 'AI-powered product roadmap for wholesale, machinery, and export-import workflows with intelligent automation insights.',
    longDescription: 'Transform your export-import business with our comprehensive AI strategy suite. We analyze your current workflows, identify bottlenecks, and create a custom roadmap for AI integration. Features include supply chain optimization, buyer-seller matching, and predictive analytics.',
    tags: ['AI', 'Export-Import', 'Strategy', 'Automation'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    ],
    features: [
      'Custom AI Roadmap',
      'Workflow Analysis',
      'Automation Recommendations',
      'ROI Projections',
      'Implementation Timeline',
    ],
    useCases: [
      'Scale export operations efficiently',
      'Reduce manual processes',
      'Improve supplier matching',
      'Optimize pricing strategies',
    ],
    techStack: ['Python', 'TensorFlow', 'FastAPI', 'React'],
    liveUrl: 'https://example.com/export-ai',
    github: 'https://github.com/kaushikadvisory/export-ai',
  },
  {
    id: 'p002',
    name: 'Machinery Sourcing Portal',
    title: 'Machinery Sourcing Portal',
    category: 'Marketplace',
    status: 'Live',
    price: 'Quote-based',
    bid: 'N/A',
    endsIn: 'Immediate',
    description: 'AI-powered supplier matching platform with real-time inventory, pricing intel, and quality verification.',
    longDescription: 'Access a curated network of verified machinery suppliers worldwide. Define your sourcing needs, and our AI algorithms match you with the best suppliers based on price, quality, delivery time, and reliability ratings. Include supplier verification, quality audits, and contract templates.',
    tags: ['Marketplace', 'Sourcing', 'B2B', 'Suppliers'],
    image: 'https://images.unsplash.com/photo-1500930993246-c8147f795b38?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1500930993246-c8147f795b38?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=900&q=80',
    ],
    features: [
      'AI Supplier Matching',
      'Real-time Inventory',
      'Price Comparison',
      'Supplier Verification',
      'Quality Ratings',
    ],
    useCases: [
      'Find verified suppliers quickly',
      'Compare prices across vendors',
      'Reduce procurement time',
      'Improve supplier quality',
    ],
    techStack: ['Node.js', 'PostgreSQL', 'React', 'Stripe'],
    liveUrl: 'https://machinery-portal.example.com',
    github: 'https://github.com/kaushikadvisory/machinery-portal',
  },
  {
    id: 'p003',
    name: 'Import-Export Analytics',
    title: 'Import-Export Analytics',
    category: 'Analytics',
    status: 'Live',
    price: 'Subscription',
    bid: 'N/A',
    endsIn: 'Ongoing',
    description: 'Comprehensive dashboards for tariffs, inventory tracking, shipment performance, and market trends.',
    longDescription: 'Monitor your entire import-export operation from one unified dashboard. Track shipments in real-time, analyze tariff changes, monitor inventory levels, and identify market opportunities. Predictive models help forecast demand and optimize inventory.',
    tags: ['Analytics', 'Dashboard', 'Data Intelligence', 'Logistics'],
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    ],
    features: [
      'Real-time Dashboards',
      'Tariff Intelligence',
      'Inventory Tracking',
      'Shipment Monitoring',
      'Predictive Analytics',
    ],
    useCases: [
      'Monitor all shipments in real-time',
      'Predict demand accurately',
      'Optimize inventory levels',
      'Stay ahead of tariff changes',
    ],
    techStack: ['Python', 'Apache Kafka', 'Elasticsearch', 'Grafana'],
    liveUrl: 'https://analytics.example.com',
    github: 'https://github.com/kaushikadvisory/export-analytics',
  },
  {
    id: 'p004',
    name: 'Wholesale AI Assistant',
    title: 'Wholesale AI Assistant',
    category: 'AI Products',
    status: 'Coming Soon',
    price: 'Reserve now',
    bid: 'N/A',
    endsIn: 'Q3 2026',
    description: 'Automated pricing strategies, negotiation support, and demand forecasting for bulk sales operations.',
    longDescription: 'Your intelligent wholesaler. Automatically optimize prices based on market conditions, customer segment, and competitor analysis. Get AI-powered negotiation recommendations, demand predictions, and customer lifetime value insights.',
    tags: ['AI', 'Wholesale', 'Pricing', 'Forecasting'],
    image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1460925895917-adf4e565db18?auto=format&fit=crop&w=900&q=80',
    ],
    features: [
      'Smart Pricing Engine',
      'Demand Forecasting',
      'Negotiation AI',
      'Customer Segmentation',
      'CLV Optimization',
    ],
    useCases: [
      'Maximize profit margins',
      'Reduce pricing decisions overhead',
      'Forecast demand accurately',
      'Identify high-value customers',
    ],
    techStack: ['Python', 'scikit-learn', 'FastAPI', 'React'],
    liveUrl: '#',
    github: 'https://github.com/kaushikadvisory/wholesale-ai',
  },
  {
    id: 'p005',
    name: 'AI Marketplace Audit',
    title: 'AI Marketplace Audit',
    category: 'Consulting',
    status: 'Live',
    price: 'Project-based',
    bid: 'N/A',
    endsIn: 'By request',
    description: 'Comprehensive audit of digital operations, supply chain optimization, and competitive positioning.',
    longDescription: 'Our expert team conducts a deep-dive analysis of your business operations. We evaluate your digital maturity, identify automation opportunities, optimize your supply chain, and recommend strategic improvements backed by data and AI insights.',
    tags: ['Consulting', 'Audit', 'Optimization', 'Strategy'],
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    ],
    features: [
      'Operations Audit',
      'Digital Maturity Assessment',
      'AI Opportunity Mapping',
      'Supply Chain Optimization',
      'Competitive Analysis',
    ],
    useCases: [
      'Identify automation opportunities',
      'Improve operational efficiency',
      'Enhance competitive positioning',
      'Plan digital transformation',
    ],
    techStack: ['Data Analysis', 'ML', 'Business Intelligence'],
    liveUrl: '#',
    github: '#',
  },
];
