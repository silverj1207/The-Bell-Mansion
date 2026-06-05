export type Village = {
  id: string;
  name: string;
  season: string;
  color: string;
  icon: string;
  symbol: string;
  description: string[];
};

export type NPC = {
  id: string;
  name: string;
  villageId: string;
  gender: string;
  age: string;
  species: string;
  role: string[];
  mbti: string;
  enneagram?: string;
  bloodType: string;
  personality: string[];
  height: string;
  appearance: string;
  outfit: string;
  description: string;
  kink?: string;
};

export type NavigationItem = {
  id: string;
  label: string;
  icon: string;
};
