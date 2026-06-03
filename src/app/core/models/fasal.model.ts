export interface Fasal {
  id: number;
  name: string;
  acreUsed: number;
  sowingDate: string;
  harvestDate?: string;
  kisanId: number;
}
export interface FasalDto {
  name: string;
  acreUsed: number;
  sowingDate: string;
  harvestDate?: string;
  kisanId: number;
}