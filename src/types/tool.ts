export interface Tool {
  id: string;
  name: string;
  description: string;
  slug: string;
  category: string;
  isPremium?: boolean;
}