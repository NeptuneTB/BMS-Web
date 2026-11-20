/** อาคาร */
export interface BuildingsEntity {
  id: string;
  siteId: string;
  code: string;
  name: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
}
