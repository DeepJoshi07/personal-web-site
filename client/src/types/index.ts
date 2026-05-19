export interface Project {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  coverImage: string;
  images: string[];
  youtubeId: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string[];
  authorId: string;
  createdAt: { toDate: () => Date } | Date;
  updatedAt: { toDate: () => Date } | Date;
  published: boolean;
  readTime?: number;
}

export interface Comment {
  id: string;
  postId: string;
  name: string;
  message: string;
  createdAt: { toDate: () => Date } | Date;
}

export interface AuthUser {
  uid: string;
  email: string | null;
}
