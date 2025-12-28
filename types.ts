
export interface VideoCourse {
  id: string;
  title: string;
  youtubeId: string;
  playlistName: string;
  duration?: string;
}

export interface Task {
  id: string;
  title: string;
  icon: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  image: string;
}

export type AppView = 'home' | 'courses' | 'recitations' | 'tasks' | 'articles';

export interface UserSession {
  email: string;
  isLoggedIn: boolean;
}
