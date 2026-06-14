import { Program, Artwork, Milestone, TeamMember, Testimonial } from './types';

export const PROGRAMS: Program[] = [
  {
    id: 'prog-acrylic-landscape',
    title: 'Heritage Landscape & Acrylics Studio',
    description: 'Immersive training on light, structure, and tribute to traditional Philippine pastoral canvases inspired by regional masters in Silang.',
    longDescription: 'Our hallmark program teaches regional youth the fine art of perspective, color-mixing, and light capture. Standardized curriculum focuses on the rich ecological and cultural landscapes of Cavite, emphasizing natural light, local flora, and regional values.',
    category: 'painting',
    duration: '12-Week Intensive',
    audience: 'Ages 12 - 18',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=800',
    syllabus: [
      'Mastering light values & shade contrasts',
      'The Amorsolo Technique: Capturing golden hour hues',
      'Stretching canvas & primer preparation',
      'Final thematic exhibition curated at our Silang gallery'
    ]
  },
  {
    id: 'prog-youth-foundations',
    title: 'Creative Youth Art Foundations',
    description: 'A sensory, joyful introduction to drawing, spatial harmony, and color expression designed for grassroots children.',
    longDescription: 'For our youngest artists, this program is designed to cultivate early motor skills, spatial coordination, and creative vocabulary. By keeping classes small, we allow kids to fully experiment with charcoal, chalk, wax, water, and cardboard mediums.',
    category: 'youth',
    duration: '8-Week Weekend Journey',
    audience: 'Ages 6 - 11',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800',
    syllabus: [
      'Basic geometry and form recognition',
      'Folk storytelling through primary colors',
      'Sensory painting without canvas limits',
      'Collaborative mural on shared canvas'
    ]
  },
  {
    id: 'prog-mixed-media',
    title: 'Eco-Art & Mixed-Media Upcycling',
    description: 'Transforming discarded Cavite agricultural and household resources into delicate mixed-media sculptural collages.',
    longDescription: 'This pioneering module focuses on ecological stewardship through creative circularity. Students gather dried bamboo branches, coconut husks, discarded paper pulp, and non-biodegradable plastics from Cavite, transforming them into premium textural collages.',
    category: 'mixed-media',
    duration: '6-Week Circular Workshop',
    audience: 'All Ages Welcome',
    image: 'https://images.unsplash.com/photo-1565192647048-f997ded87958?auto=format&fit=crop&q=80&w=800',
    syllabus: [
      'Philosophy of Eco-Art & Circular design',
      'Organic dyes extraction from Cavite local flora',
      'Structural assembly & adhesives safety',
      'Exhibited series: "Reborn Narratives"'
    ]
  },
  {
    id: 'prog-barangay-outreach',
    title: 'Sining Alay: Barangay Art Missions',
    description: 'Mobile art workshops serving remote mountain barangays across Silang with free artistic kits and pop-up teaching circles.',
    longDescription: 'This is the beating heart of our nonprofit name, "ARTreach". We travel directly to isolated mountain communities, providing free professional-grade sketchbooks, watercolors, brushes, and mentorship to children who otherwise have zero access to artistic classrooms.',
    category: 'community',
    duration: 'Ongoing Seasonal Caravan',
    audience: 'Grassroots Communities',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800',
    syllabus: [
      'Expressive therapeutic water-coloring',
      'Local landmark sketching',
      'Community healing circle discussions',
      'Mural painted onto local municipal walls'
    ]
  }
];

export const ARTWORKS: Artwork[] = [
  {
    id: 'art-harvest',
    title: 'Amorsolo’s Light: Harvest in Silang',
    artist: 'Alfea Ramos',
    year: 2025,
    medium: 'Acrylic on Canvas',
    category: 'student',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=800',
    description: 'A glowing homage to Philippine farmworkers, painted during our Cavite Heritage Workshop.'
  },
  {
    id: 'art-hope',
    title: 'Bungkos ng Pag-asa (Bunch of Hope)',
    artist: 'Silang Youth Center Collective',
    year: 2024,
    medium: 'Mixed-Media Collage',
    category: 'workshop',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800',
    description: 'A massive 8-foot mural constructed of recycled canvas scraps and local agricultural fibers.'
  },
  {
    id: 'art-glimpse',
    title: 'Sulyap sa Bukas (Glimpse of Tomorrow)',
    artist: 'Emmanuel Cruz (Age 11)',
    year: 2026,
    medium: 'Watercolor on Cold Press',
    category: 'student',
    image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=800',
    description: 'A heartwarming portrait of a local street vendor showing the bright, colorful dreams in his eyes.'
  },
  {
    id: 'art-tropical-flora',
    title: 'Tropical Symphony in Silang Gardens',
    artist: 'Community Workshop Batch 2025',
    year: 2025,
    medium: 'Natural Dyes & Textile Collage',
    category: 'workshop',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=800',
    description: 'Created by 20 mothers of Silang Cavite, utilizing extracted pigments from wild hibiscus and turmeric.'
  },
  {
    id: 'art-sunset',
    title: 'Takip-silim sa Ibabaw ng Cavite',
    artist: 'Maria Clara Santos',
    year: 2025,
    medium: 'Oil on Canvas Panel',
    category: 'student',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
    description: 'An atmospheric study of twilight descending over the pineapple fields of Cavite.'
  },
  {
    id: 'art-caravan-smile',
    title: 'Joy in the Highlands of Barangay Carmen',
    artist: 'Evelyn G. (Outreach Outreach Focus)',
    year: 2024,
    medium: 'Visual Documentary Photograph',
    category: 'outreach',
    image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800',
    description: 'Captured during our 2024 Sining Alay Caravan where we distributed over 200 free artist sets.'
  }
];

export const MILESTONES: Milestone[] = [
  {
    year: '2002',
    title: 'Founding from a Garage',
    description: 'Our organization was born with just 10 wooden folding chairs, a box of charcoal, and a simple dream inside a family garage in Silang, Cavite.'
  },
  {
    year: '2008',
    title: 'Mobile Barangay Caravan',
    description: 'Launched our rural mobile teaching caravan, taking paint kits on small backroads to mountain schoolrooms with zero creative supplies.'
  },
  {
    year: '2015',
    title: 'Partnerships & Academic Integration',
    description: 'Established regular partnerships with regional public grade schools in Silang, Cavite, embedding portfolio-grade art in local co-curricular activities.'
  },
  {
    year: '2021',
    title: 'Pandemic Creative Survival Kits',
    description: 'As schools shifted online, we hand-delivered over 1,500 sealed creative survival kits and coloring therapists sheets directly to residential doorways.'
  },
  {
    year: '2026',
    title: '24 Years & 7,000+ Journeys',
    description: 'Now celebrating nearly a quarter century of structural action, with 7,000+ graduates empowered and a permanent workshop gallery in Silang.'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Teacher Maria Teresa Esmero',
    role: 'Founder & Executive Creative Director',
    bio: 'A native visual artist of Cavite, Maria Teresa founded ARTreach in 2002 with the fierce belief that fine-art theory and expression are fundamental democratic rights of every child, regardless of socioeconomic background.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Kuya Gabriel Bautista',
    role: 'Head of Community Missions & Supplies Logistics',
    bio: 'An organizer and custom frame artist, Gabriel manages the mobile caravan, securing material sponsorships and packing modular art kits to send to our remote target communities.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Teacher Isabela Ramos',
    role: 'Lead Youth & Acrylics Specialist Instructor',
    bio: 'Isabela is a graduate of fine arts who specializes in teaching traditional Filipino folk art, guiding student groups in exploring texture and ecological-art materials.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Princess Joy Almeda',
    role: 'Alumna, now Visual Communications Major',
    content: 'Teacher Teresa and the ARTreach team did not just teach me how to hold an oil brush. They validated my view of the world. Coming from a simple farming family in Silang, I thought academy arts were only for the wealthy. They gave me a portfolio that won me a university scholarship.',
    rating: 5,
    year: 'Batch 2018'
  },
  {
    id: 'test-2',
    name: 'Hon. Reynaldo Mansalay',
    role: 'Silang Barangay Councilor & Partner',
    content: 'The Sining Alay caravan did wonders for the young people in our inland upland zones. It reduced local youth truancy and unlocked self-esteem. We are proud to support ARTreach Missions for their tireless work of 24 consecutive years.',
    rating: 5,
    year: 'LGU Partner since 2012'
  },
  {
    id: 'test-3',
    name: 'Dra. Sylvia H. Cruz',
    role: 'Educational Psychologist & Board Supporter',
    content: 'Creative outlet is a clinical necessity for healthy youth development. ARTreach has maintained a persistent standard of excellence. Their organic approach to local materials and cultural pride makes this Silang\'s finest community gem.',
    rating: 5,
    year: 'Supporter'
  }
];
