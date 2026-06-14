export type ActivePage = 'home' | 'about' | 'programs' | 'gallery' | 'support' | 'contact';

export interface Program {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'painting' | 'mixed-media' | 'community' | 'youth';
  duration: string;
  audience: string;
  image: string;
  syllabus: string[];
}

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: number;
  medium: string;
  category: 'student' | 'outreach' | 'workshop';
  image: string;
  description: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  year: string;
}

export interface ContactSubmission {
  name: string;
  email: string;
  message: string;
}

export interface VolunteerSubmission {
  fullName: string;
  email: string;
  phone: string;
  areaOfInterest: string;
  experience: string;
}
