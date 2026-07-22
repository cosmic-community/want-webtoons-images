// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Image/file metafield structure from Cosmic
export interface CosmicImage {
  url: string;
  imgix_url: string;
}

// Status label options
export type SeriesStatus = 'Ongoing' | 'Completed' | 'Hiatus';

// Series object type
export interface Series extends CosmicObject {
  type: 'series';
  metadata: {
    title?: string;
    description?: string;
    cover_image?: CosmicImage;
    author?: string;
    genre?: string;
    status_label?: string;
  };
}

// Episode object type
export interface Episode extends CosmicObject {
  type: 'episodes';
  metadata: {
    title?: string;
    episode_number?: number;
    series?: Series;
    cover_thumbnail?: CosmicImage;
    panels?: CosmicImage[];
    story_text?: string;
  };
}

// Cosmic API response wrapper
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isSeries(obj: CosmicObject): obj is Series {
  return obj.type === 'series';
}

export function isEpisode(obj: CosmicObject): obj is Episode {
  return obj.type === 'episodes';
}