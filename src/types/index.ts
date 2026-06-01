export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  image?: string;
}

export interface TeamMember {
  name: string;
  title: string;
  bio: string;
  image: string;
  qualifications: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  review: string;
  date: string;
  service?: string;
}

export interface AppointmentForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}
