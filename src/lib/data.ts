
import type { Course, Testimonial, Order } from './types';
import placeholderImages from './placeholder-images.json';

export const courses: Course[] = [
  {
    id: 1,
    slug: 'startup-fundamentals',
    title: 'Startup Fundamentals: From Idea to Launch',
    description: 'Master the essential steps to turn your business idea into a reality.',
    longDescription: 'This comprehensive course covers everything from validating your idea and creating a business plan to securing funding and launching your product. Taught by a seasoned entrepreneur, you\'ll gain practical insights and a step-by-step framework for success.',
    price: 99.99,
    instructor: {
      name: 'Jane Doe',
      bio: 'Serial entrepreneur and angel investor with over 15 years of experience building successful tech companies.',
      avatarId: 'instructor-1'
    },
    duration: '6 weeks',
    level: 'Beginner',
    imageUrl: placeholderImages.placeholderImages.find(p => p.id === 'course-1')?.imageUrl || '',
    imageHint: placeholderImages.placeholderImages.find(p => p.id === 'course-1')?.imageHint || '',
    rating: 5,
    category: 'Business Strategy',
    whatYoullLearn: [
      'How to validate your business idea',
      'Crafting a compelling business plan',
      'Fundamentals of market research',
      'Strategies for bootstrapping and fundraising',
      'Go-to-market and launch planning'
    ]
  },
  {
    id: 2,
    slug: 'financial-modeling-for-startups',
    title: 'Financial Modeling for Startups',
    description: 'Learn to build robust financial models to drive your business forward.',
    longDescription: 'Financial projections are the lifeblood of any startup. In this course, you\'ll learn how to build financial models from scratch, forecast revenue, manage cash flow, and present your financials to investors with confidence.',
    price: 149.99,
    instructor: {
      name: 'John Smith',
      bio: 'CFO for multiple venture-backed startups and a former investment banker. Expert in financial analysis and strategy.',
      avatarId: 'instructor-2'
    },
    duration: '8 weeks',
    level: 'Intermediate',
    imageUrl: placeholderImages.placeholderImages.find(p => p.id === 'course-2')?.imageUrl || '',
    imageHint: placeholderImages.placeholderImages.find(p => p.id === 'course-2')?.imageHint || '',
    rating: 5,
    category: 'Finance',
    whatYoullLearn: [
      'Building a 3-statement financial model',
      'SaaS metrics and cohort analysis',
      'Valuation methodologies for startups',
      'Cash flow management and forecasting',
      'Preparing for investor due diligence'
    ]
  },
  {
    id: 3,
    slug: 'mastering-sales-and-networking',
    title: 'Mastering Sales and Networking',
    description: 'Unlock the secrets to building relationships and closing deals.',
    longDescription: 'Sales is more than just a transaction; it\'s about building lasting relationships. This course will teach you the art and science of networking, lead generation, crafting the perfect pitch, and mastering the sales process from start to finish.',
    price: 79.99,
    instructor: {
      name: 'Emily White',
      bio: 'Top-performing sales executive with a track record of exceeding targets at high-growth SaaS companies.',
      avatarId: 'instructor-3'
    },
    duration: '4 weeks',
    level: 'Beginner',
    imageUrl: placeholderImages.placeholderImages.find(p => p.id === 'course-3')?.imageUrl || '',
    imageHint: placeholderImages.placeholderImages.find(p => p.id === 'course-3')?.imageHint || '',
    rating: 4,
    category: 'Sales',
    whatYoullLearn: [
      'Effective networking strategies online and offline',
      'Building and managing a sales pipeline',
      'Consultative selling techniques',
      'Overcoming objections and closing deals',
      'Using CRM tools to optimize your workflow'
    ]
  },
  {
    id: 4,
    slug: 'advanced-leadership-skills',
    title: 'Advanced Leadership for Entrepreneurs',
    description: 'Scale your leadership as you scale your company.',
    longDescription: 'As your company grows, so must your leadership skills. This course is for founders and managers looking to transition from leading a small team to leading an organization. We cover strategic thinking, building culture, managing high-performing teams, and personal leadership development.',
    price: 199.99,
    instructor: {
      name: 'Michael Brown',
      bio: 'Executive coach and former CEO who scaled his company from 5 to 500 employees before a successful exit.',
      avatarId: 'instructor-4'
    },
    duration: '10 weeks',
    level: 'Advanced',
    imageUrl: placeholderImages.placeholderImages.find(p => p.id === 'course-4')?.imageUrl || '',
    imageHint: placeholderImages.placeholderImages.find(p => p.id === 'course-4')?.imageHint || '',
    rating: 5,
    category: 'Leadership',
    whatYoullLearn: [
      'Developing a strategic vision and communicating it effectively',
      'How to hire, develop, and retain A-player talent',
      'Building a strong and scalable company culture',
      'Effective delegation and empowerment',
      'Managing organizational change'
    ]
  },
  {
    id: 5,
    slug: 'digital-marketing-for-growth',
    title: 'Digital Marketing for Growth',
    description: 'Acquire customers online with proven digital marketing strategies.',
    longDescription: 'This course is a deep dive into the world of digital marketing. You\'ll learn about SEO, SEM, content marketing, social media marketing, and email marketing. We focus on a data-driven approach to acquiring and retaining customers efficiently.',
    price: 129.99,
    instructor: {
      name: 'Jane Doe',
      bio: 'Growth marketing expert who has helped multiple startups achieve explosive growth and user acquisition.',
      avatarId: 'instructor-1'
    },
    duration: '8 weeks',
    level: 'Intermediate',
    imageUrl: placeholderImages.placeholderImages.find(p => p.id === 'course-5')?.imageUrl || '',
    imageHint: placeholderImages.placeholderImages.find(p => p.id === 'course-5')?.imageHint || '',
    rating: 5,
    category: 'Marketing',
    whatYoullLearn: [
      'Fundamentals of Search Engine Optimization (SEO)',
      'Running effective Google and Facebook Ad campaigns',
      'Creating a content marketing engine',
      'Building an email list and marketing automation',
      'Analyzing data with Google Analytics'
    ]
  },
  {
    id: 6,
    slug: 'product-management-essentials',
    title: 'Product Management Essentials',
    description: 'Learn how to build products that customers love.',
    longDescription: 'Great companies are built on great products. This course introduces the core principles of product management, including customer discovery, product-market fit, agile development, roadmap planning, and launching new features.',
    price: 159.99,
    instructor: {
      name: 'John Smith',
      bio: 'Senior Product Manager at a leading tech company with experience launching and scaling successful products.',
      avatarId: 'instructor-2'
    },
    duration: '8 weeks',
    level: 'Intermediate',
    imageUrl: placeholderImages.placeholderImages.find(p => p.id === 'course-6')?.imageUrl || '',
    imageHint: placeholderImages.placeholderImages.find(p => p.id === 'course-6')?.imageHint || '',
    rating: 4,
    category: 'Product',
    whatYoullLearn: [
      'The product manager role and responsibilities',
      'Conducting user interviews and market research',
      'Defining a product vision and strategy',
      'Working with engineering and design teams',
      'Prioritization frameworks and roadmap planning'
    ]
  },
  {
    id: 7,
    slug: 'personality-development-soft-skills',
    title: 'Personality Development & Soft Skills',
    description: 'Enhance your professional presence and communication skills.',
    longDescription: 'This course focuses on building confidence, improving communication, and developing the soft skills necessary to succeed in any business environment. From body language to public speaking, you will learn how to present yourself effectively and build strong professional relationships.',
    price: 49.99,
    instructor: {
      name: 'Emily White',
      bio: 'Communication coach and corporate trainer specializing in leadership presence and soft skills development.',
      avatarId: 'instructor-3'
    },
    duration: '4 weeks',
    level: 'Beginner',
    imageUrl: placeholderImages.placeholderImages.find(p => p.id === 'course-7')?.imageUrl || '',
    imageHint: placeholderImages.placeholderImages.find(p => p.id === 'course-7')?.imageHint || '',
    rating: 5,
    category: 'Personal Development',
    whatYoullLearn: [
      'Mastering confident body language and first impressions',
      'Developing clear and persuasive communication skills',
      'Techniques for effective public speaking and presentations',
      'Improving negotiation and conflict resolution abilities',
      'Building a strong personal brand and professional network'
    ]
  },
  {
    id: 8,
    slug: 'sales-mastery',
    title: 'Sales Mastery: From Prospect to Partner',
    description: 'Learn the art and science of modern sales to build lasting customer relationships and drive revenue.',
    longDescription: 'This course dives deep into advanced sales methodologies, negotiation tactics, and client management strategies. You will learn how to build a predictable sales pipeline, master the art of the pitch, and turn one-time customers into long-term partners. Ideal for sales professionals, founders, and anyone looking to master the skill of selling.',
    price: 129.99,
    instructor: {
      name: 'Michael Brown',
      bio: 'Executive coach and former CEO who scaled his company from 5 to 500 employees before a successful exit.',
      avatarId: 'instructor-4'
    },
    duration: '6 weeks',
    level: 'Intermediate',
    imageUrl: placeholderImages.placeholderImages.find(p => p.id === 'course-8')?.imageUrl || '',
    imageHint: placeholderImages.placeholderImages.find(p => p.id === 'course-8')?.imageHint || '',
    rating: 5,
    category: 'Sales',
    whatYoullLearn: [
      'Advanced prospecting and lead generation techniques',
      'Crafting and delivering a winning sales pitch',
      'Mastering negotiation and closing strategies',
      'Building long-term client relationships and maximizing lifetime value',
      'Leveraging technology to accelerate the sales cycle'
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    name: 'Alex Johnson',
    title: 'Founder, Tech Innovators Inc.',
    quote: 'The Startup Fundamentals course was a game-changer for me. It provided a clear roadmap and gave me the confidence to finally launch my business. I couldn\'t have done it without Growth Passives!',
    avatarId: 'avatar-1',
    rating: 5
  },
  {
    name: 'Samantha Lee',
    title: 'CEO, Creative Solutions',
    quote: 'As a non-financial founder, the Financial Modeling course was invaluable. I can now speak to investors with confidence and make data-driven decisions for my company. Highly recommended!',
    avatarId: 'avatar-2',
    rating: 5
  }
];


export const orders: Order[] = [
  {
    id: 'GP-2024-001',
    date: '2024-05-15',
    total: 99.99,
    status: 'Completed',
    items: [
      {
        id: 1,
        title: 'Startup Fundamentals: From Idea to Launch',
        price: 99.99,
        imageUrl: placeholderImages.placeholderImages.find(p => p.id === 'course-1')?.imageUrl || '',
        quantity: 1
      }
    ]
  },
  {
    id: 'GP-2024-002',
    date: '2024-06-01',
    total: 229.98,
    status: 'Completed',
    items: [
      {
        id: 2,
        title: 'Financial Modeling for Startups',
        price: 149.99,
        imageUrl: placeholderImages.placeholderImages.find(p => p.id === 'course-2')?.imageUrl || '',
        quantity: 1
      },
      {
        id: 3,
        title: 'Mastering Sales and Networking',
        price: 79.99,
        imageUrl: placeholderImages.placeholderImages.find(p => p.id === 'course-3')?.imageUrl || '',
        quantity: 1
      }
    ]
  },
  {
    id: 'GP-2024-003',
    date: '2024-07-10',
    total: 199.99,
    status: 'Processing',
    items: [
       {
        id: 4,
        title: 'Advanced Leadership for Entrepreneurs',
        price: 199.99,
        imageUrl: placeholderImages.placeholderImages.find(p => p.id === 'course-4')?.imageUrl || '',
        quantity: 1
      }
    ]
  }
]
