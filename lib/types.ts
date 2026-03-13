export type PostType = "tech" | "carnatic" | "mixed";

export type PlatformOptions = {
  substack: {
    enabled: boolean;
    titleOverride: string;
  };
  instagram: {
    enabled: boolean;
    caption: string;
    videoUrl: string;
  };
  twitter: {
    enabled: boolean;
    text: string;
  };
};

export type SyndicationStatus = {
  substack?: string;
  instagram?: string;
  twitter?: string;
};

export type Post = {
  id: number;
  title: string;
  body: string;
  type: PostType;
  platformOptions: PlatformOptions;
  canonicalUrl: string;
  createdAt: string;
  syndicationStatus: SyndicationStatus;
};

