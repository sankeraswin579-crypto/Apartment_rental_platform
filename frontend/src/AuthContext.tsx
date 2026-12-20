import { createContext, useContext, useState, type ReactNode } from 'react'
import api from './api'
import type { User } from './types'
type AuthValue = { user: User | null; login: (email:string,password:string)=>Promise<void>; register:(body:object)=>Promise<void>; logout:()=>void }
const AuthContext = createContext<AuthValue | null>(null)
export function AuthProvider({children}:{children:ReactNode}) {
  const [user,setUser] = useState<User|null>(() => { try { return JSON.parse(localStorage.getItem('user') || 'null') } catch { return null } })
  const save = (data:any) => { localStorage.setItem('token',data.access_token); localStorage.setItem('user',JSON.stringify(data.user)); setUser(data.user) }
  const login = async (email:string,password:string) => save((await api.post('/api/auth/login',{email,password})).data)
  const register = async (body:object) => save((await api.post('/api/auth/register',body)).data)
  const logout = () => { localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null) }
  return <AuthContext.Provider value={{user,login,register,logout}}>{children}</AuthContext.Provider>
}
export const useAuth = () => { const value = useContext(AuthContext); if (!value) throw new Error('useAuth must be inside AuthProvider'); return value }
