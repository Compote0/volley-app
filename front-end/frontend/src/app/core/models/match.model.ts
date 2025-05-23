export type Match = {
  id: number;
  equipeA: string;
  equipeB: string;
  dateHeure: string | Date;
  lieu: string;
  scoreA: number;
  scoreB: number;
  statut: string;
  imagePath?: string;
};
