
export interface Performance {
  id: string;
  date: string;
  title: string;
  venue: string;
  program: string[];
  link?: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
}

export interface VideoAsset {
  id: string;
  title: string;
  subtitle: string;
  thumbnail: string;
  url: string;
  type: 'youtube' | 'external';
}

export interface InquiryForm {
  name: string;
  email: string;
  type: 'performance' | 'lesson' | 'general';
  message: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
