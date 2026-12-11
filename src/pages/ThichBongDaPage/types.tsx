export interface Author {
    id: string;
    name: string;
    avatar?: string;
}

export interface Story {
    id: string;
    title: string;
    image: string;
    badge?: string;
}

export interface Post {
    id: string;
    author: Author;
    timeAgo: string;
    title: string;
    subtitle?: string;
    paragraphs: string[];
    images: string[];
    link?: string;
}

export interface FeaturedPost {
    id: string;
    author: Author;
    timeAgo: string;
    title: string;
    image: string;
    likes: number;
    comments: number;
    views: string;
}

export interface MenuItem {
    id: string;
    label: string;
    icon: string;
    to: string;
}

export interface LeagueItem {
    id: string;
    label: string;
    to: string;
}