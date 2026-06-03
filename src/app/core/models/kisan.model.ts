export interface Kisan {
  id: number;
  name: string;
  photoUrl: string;
  phoneNumber: string;
  totalZameen: number;
  ownZameen: number;
  leaseZameen: number;
  freeZameen: number;
  totalLeaseAmount: number;
  ozars: OzarSummary[];
  zameens: ZameenSummary[];
}
export interface KisanDto {
  name: string;
  photoUrl: string;
  phoneNumber: string;
}
export interface OzarSummary {
  id: number;
  name: string;
  brand: string;
  quantity: number;
}
export interface ZameenSummary {
  id: number;
  totalAcre: number;
  isLease: boolean;
  leaseAmount: number;
  location: string;
}