import { useState } from 'react'

interface LoginCredentials {
  email: string
  password: string
}

export const useActionLogin = () => {
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    setIsLoading(true)
    setError(null)



    try {
      console.log('Attempting to login with:', credentials)
      console.log('Server URL:', process.env.NEXT_PUBLIC_SERVER_URL)

      const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/admin/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      })

      console.log('Response status:', response.status)
      const data = await response.json()

      console.log('Response data:', data)

      if (response.ok && data.status) {
        // เก็บใน localStorage สำหรับ backward compatibility
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))

        // เก็บใน cookies เพื่อให้ middleware อ่านได้
        const accessTokenName = process.env.NEXT_PUBLIC_ACCESS_TOKEN_NAME || 'retirement-lottery-access-token'

        // ตั้งค่า cookie อย่างระมัดระวัง
        const secure = window.location.protocol === 'https:' ? '; secure' : ''

        document.cookie = `${accessTokenName}=${data.token}; path=/; max-age=${6 * 60 * 60}; samesite=lax${secure}`

        return true
      } else {
        setError(data.message || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ')

        return false
      }
    } catch (err) {
      console.error('Login error:', err)
      setError('เกิดข้อผิดพลาดในการเชื่อมต่อกับเซิร์ฟเวอร์')

      return false
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    // ลบจาก localStorage
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    // ลบจาก cookies
    const accessTokenName = process.env.NEXT_PUBLIC_ACCESS_TOKEN_NAME || 'retirement-lottery-access-token'
    const refreshTokenName = process.env.NEXT_PUBLIC_REFRESH_TOKEN_NAME || 'retirement-lottery-refresh-token'

    document.cookie = `${accessTokenName}=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT`
    document.cookie = `${refreshTokenName}=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT`
  }

  return { login, logout, error, isLoading }
}
