export interface Batch {
  id: string;
  batchNumber: string;
  title: string;
  stage: 'Steeping' | 'Fermenting' | 'Carbonating';
  progress: number; // 0 to 100
  color: string;
  thumbnail: string;
  videoUrl: string;
  meetup: {
    location: string;
    date: string;
    isoDate: string;
    link: string;
  };
}

export const BATCHES: Batch[] = [
  {
    id: 'batch-09',
    batchNumber: '09',
    title: 'Spiced Pear',
    stage: 'Fermenting',
    progress: 65,
    color: '#D4A373',
    thumbnail: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://cdn.coverr.co/videos/960/600/coverr-poured-beer-in-a-glass-1036.mp4',
    meetup: {
      location: 'The Garden Studio, Nairobi',
      date: 'May 15th, 6:00 PM',
      isoDate: '2026-05-15T18:00:00',
      link: '#'
    }
  },
  {
    id: 'batch-10',
    batchNumber: '10',
    title: 'Wild Hibiscus',
    stage: 'Steeping',
    progress: 20,
    color: '#FF6B6B',
    thumbnail: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://cdn.coverr.co/videos/960/600/coverr-water-ripples-in-a-pool-1024.mp4',
    meetup: {
      location: 'Urban Coffee, Westlands',
      date: 'May 22nd, 5:30 PM',
      isoDate: '2026-05-22T17:30:00',
      link: '#'
    }
  },
  {
    id: 'batch-08',
    batchNumber: '08',
    title: 'Mango Basil',
    stage: 'Carbonating',
    progress: 90,
    color: '#FFD93D',
    thumbnail: 'https://images.unsplash.com/photo-1600271886311-dc5436506d3c?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://cdn.coverr.co/videos/960/600/coverr-pouring-tea-in-a-glass-1025.mp4',
    meetup: {
      location: 'Lavington Mall Rooftop',
      date: 'May 10th, 4:00 PM',
      isoDate: '2026-05-10T16:00:00',
      link: '#'
    }
  }
];
