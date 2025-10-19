
export interface Character {
  name: string;
  description: string;
  clothing: string;
}

export interface Style {
  artStyle: string;
  artistInfluence: string;
  technicalDetails: string;
}

export interface Scene {
  action: string;
  mood: string;
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
}
