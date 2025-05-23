export type Match = {
  id: number;
  equipeA: string;
  equipeB: string;
  dateHeure: string | Date | null;
  lieu: string;
  scoreA: number;
  scoreB: number;
  statut: string;
  imagePath?: string;
};
