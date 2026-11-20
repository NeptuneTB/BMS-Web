export interface Organization { id: string; code: string; name: string }
export interface Site { id: string; organizationId: string; name: string }
export interface Building { id: string; siteId: string; code: string; name: string }
export interface Floor { id: string; buildingId: string; name: string }
export interface Room { id: string; floorId: string; name: string }
export interface LocationNode { id: string; name: string; kind: string; children?: LocationNode[] }
