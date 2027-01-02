export type Review = {
  id: string;
  name: string;
  rating: number;
  text: string;
  destination: string;
  tripDate: string;
  verified: boolean;
  isVideo?: boolean;
  avatarSeed: string;
};
