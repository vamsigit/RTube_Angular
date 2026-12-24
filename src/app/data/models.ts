// =========================================================
// TypeScript INTERFACES = the "shape" of our data.
// React (plain JS) never checked that a video has a title.
// Angular uses TypeScript, so a typo like video.titel is a
// RED ERROR in the editor, before the app even runs.
// =========================================================
export interface Comment {
  user: string;
  age: string;
  text: string;
}

export interface Video {
  id: string;
  title: string;
  channel: string;
  views: string; // "1.2M", "845K", "0"
  age: string;
  duration: string; // "10:24"
  thumb?: string; // ? = optional
  videoFile?: string;
  youtubeId?: string;
  likes: number;
  category: string;
  visibility?: 'public' | 'private'; // only these two words are allowed
  isNew?: boolean;
  description: string;
  descriptionHtml?: string; // formatted text, shown with [innerHTML]
  bonusHtml?: string;
  notesFile?: string;
  chapters: string[];
  tags: string[];
  comments: Comment[];
}

export interface Article {
  id: string;
  title: string;
  author: string;
  published: string; // ISO date, shown with the date pipe
  videoId: string; // the video this article goes with
  paragraphs: string[];
}

export interface User {
  name: string;
  email: string;
}
