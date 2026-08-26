import { img } from './images'

export const team = [
  {
    name: 'Naledi Khumalo',
    role: 'Founder & Lead Photographer',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&h=700&q=85',
    bio: 'Twelve years behind the camera, starting with township portraiture before moving into editorial weddings.',
    specialties: ['Weddings', 'Portraits'],
    social: { instagram: '#', linkedin: '#' },
  },
  {
    name: 'Sipho Ndlovu',
    role: 'Commercial Director',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&h=700&q=85',
    bio: 'Leads brand and product work, formerly a set photographer for regional advertising campaigns.',
    specialties: ['Commercial', 'Product'],
    social: { instagram: '#', linkedin: '#' },
  },
  {
    name: 'Thandeka Mokoena',
    role: 'Portrait & Fashion Lead',
    photo: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&h=700&q=85',
    bio: 'Studied fine art photography in Cape Town, now shoots BeeForReal\u2019s editorial and fashion bookings.',
    specialties: ['Fashion', 'Portraits'],
    social: { instagram: '#', linkedin: '#' },
  },
  {
    name: 'Jason Botha',
    role: 'Aerial & Events',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&h=700&q=85',
    bio: 'Licensed drone pilot covering venues, estates, and large-scale corporate events across Gauteng.',
    specialties: ['Drone', 'Events'],
    social: { instagram: '#', linkedin: '#' },
  },
]

export const services = [
  {
    name: 'Photography',
    price: 'Enquire for a quote',
    duration: 'Custom sessions',
    description: 'Professional photography for portraits, events, brands, and the moments worth remembering.',
    category: 'Photography',
  },
  {
    name: 'Videography',
    price: 'Enquire for a quote',
    duration: 'Custom productions',
    description: 'Cinematic video production for events, campaigns, social content, and personal stories.',
    category: 'Videography',
  },
  {
    name: 'Graphic Designing',
    price: 'Enquire for a quote',
    duration: 'Custom projects',
    description: 'Creative graphic design for brands, campaigns, social media, and promotional materials.',
    category: 'Graphic Design',
  },
]

export const pricingTiers = [
  {
    name: 'Basic',
    price: 'R 1,200',
    unit: '/ session',
    features: ['1 hour session', '10 edited photos', 'Online gallery', '1 location'],
  },
  {
    name: 'Standard',
    price: 'R 2,800',
    unit: '/ session',
    features: ['2 hour session', '30 edited photos', 'Online gallery', '2 locations', 'Print release'],
    featured: true,
  },
  {
    name: 'Premium',
    price: 'R 5,500',
    unit: '/ session',
    features: ['Half-day session', '80 edited photos', 'Online gallery', 'Unlimited locations', 'Print release', '1 printed album'],
  },
  {
    name: 'Wedding',
    price: 'R 8,500',
    unit: '/ event',
    features: ['Full-day coverage', '2 photographers', '400+ edited photos', 'Engagement session', 'Printed album'],
  },
]

export const testimonials = [
  {
    name: 'Amahle Dube',
    photo: img('bfr-t1', 200, 200),
    rating: 5,
    quote:
      'Every photo felt like it understood the moment, not just captured it. Our wedding gallery still gives us chills.',
  },
  {
    name: 'Marco Pienaar',
    photo: img('bfr-t2', 200, 200),
    rating: 5,
    quote:
      'BeeForReal shot our product launch and delivered a gallery that our whole marketing team is still using.',
  },
  {
    name: 'Refilwe Mahlangu',
    photo: img('bfr-t3', 200, 200),
    rating: 5,
    quote:
      'Patient with our toddler, fast with the edits, and the family portraits are now framed in every room.',
  },
  {
    name: 'Devan Chetty',
    photo: img('bfr-t4', 200, 200),
    rating: 4,
    quote: 'Professional from the first call to final delivery. The drone footage of the venue sold the estate.',
  },
]

export const stats = [
  { label: 'Years Experience', value: '12+' },
  { label: 'Projects Completed', value: '640+' },
  { label: 'Happy Clients', value: '480+' },
  { label: 'Countries Worked', value: '6' },
]

export const colorPresets = [
  { name: 'Black + Red', primary: '#0a0a0b', secondary: '#c81e2c' },
  { name: 'Black + Gold', primary: '#0a0a0b', secondary: '#d4af37' },
  { name: 'Black + Blue', primary: '#0a0a0b', secondary: '#2f6fed' },
  { name: 'White + Black', primary: '#f3f1ec', secondary: '#0a0a0b' },
  { name: 'Purple + Black', primary: '#0a0a0b', secondary: '#8b5cf6' },
  { name: 'Forest + Black', primary: '#0a0a0b', secondary: '#2f6f4f' },
]
