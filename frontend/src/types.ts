export type Role = 'Tenant' | 'Landlord'
export type User = { id: string; name: string; email: string; role: Role }
export type Property = { id: string; title: string; description: string; city: string; area: string; price: number; bedrooms: number; tags: string[]; owner_id: string; is_available: boolean }
