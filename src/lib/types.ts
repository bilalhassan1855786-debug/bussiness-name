export interface BusinessNameResult {
  name: string;
  tagline: string;
  reason: string;
  domain: string;
  category: "creative" | "professional" | "playful" | "premium" | "tech";
}

export interface GenerateRequest {
  niche: string;
  style: string;
  keywords: string;
}