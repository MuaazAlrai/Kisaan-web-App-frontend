export interface Zameen {
  id: number;
  totalAcre: number;
  isLease: boolean;
  leaseAmount: number;
  leaseAmountPerAcre: number;
  location: string;
  kisanId: number;
}
export interface ZameenDto {
  totalAcre: number;
  isLease: boolean;
  leaseAmount: number;
  leaseAmountPerAcre: number;
  location: string;
  kisanId: number;
}