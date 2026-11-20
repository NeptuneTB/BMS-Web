/** Role */
export interface RolesPermissionsEntity {
  id: string;
  code: string;
  name: string;
  permissions: string[];
  createdAt: Date;
  updatedAt: Date;
}
