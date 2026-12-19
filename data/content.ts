export type GalleryItem = {
  id: number;
  title: string;
  category: "Places" | "Activities" | "Moments";
  location: string;
  image: string;
  description: string;
};

export const gallery: GalleryItem[] = [
  {
    id: 1, title: "A city of stories", category: "Places", location: "Cebu City",
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=85",
    description: "Exploring the character, heritage, and everyday rhythm of the city."
  },
  {
    id: 2, title: "Learning in motion", category: "Activities", location: "Educational visit",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
    description: "A glimpse into learning beyond the four walls of a classroom."
  },
  {
    id: 3, title: "The little details", category: "Moments", location: "Cebu, Philippines",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    description: "Small moments and unexpected discoveries along the way."
  },
  {
    id: 4, title: "Architecture & heritage", category: "Places", location: "Cebu",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85",
    description: "Observing how places preserve memories and tell stories."
  },
  {
    id: 5, title: "Shared discoveries", category: "Activities", location: "Tour day",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85",
    description: "Learning together, asking questions, and sharing new perspectives."
  },
  {
    id: 6, title: "Postcard moments", category: "Moments", location: "Cebu, Philippines",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
    description: "A collection of views worth remembering."
  }
];

export const journals = [
  {
    day: "DAY 01", date: "Add your tour date", title: "The journey begins",
    excerpt: "The first day was all about arriving with curiosity and an open mind. I looked forward to seeing new places, meeting people, and connecting classroom lessons with real experiences.",
    tag: "First impressions"
  },
  {
    day: "DAY 02", date: "Add your tour date", title: "Learning beyond the classroom",
    excerpt: "Every visit offered a different perspective. Observing how people work and how organizations operate helped me appreciate the practical side of what we study.",
    tag: "New perspectives"
  },
  {
    day: "DAY 03", date: "Add your tour date", title: "Taking the lessons home",
    excerpt: "As the trip continued, I began to recognize how much can be learned by simply paying attention, asking questions, and reflecting on each experience.",
    tag: "Reflections"
  }
];

export const certificates = [
  { id: 1, title: "Educational Tour Certificate", issuer: "Add institution / organizer", date: "Add date", description: "Certificate of participation or completion. Replace this sample with your certificate details." },
  { id: 2, title: "Seminar / Training Certificate", issuer: "Add institution / organizer", date: "Add date", description: "Add another certificate earned during the educational tour." },
  { id: 3, title: "Participation Recognition", issuer: "Add institution / organizer", date: "Add date", description: "Use this space to describe the recognition or activity." }
];
