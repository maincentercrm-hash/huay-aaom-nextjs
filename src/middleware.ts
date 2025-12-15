// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Dynamic token names from environment variables
const ACCESS_TOKEN_NAME = process.env.NEXT_PUBLIC_ACCESS_TOKEN_NAME || 'access-token';
const REFRESH_TOKEN_NAME = process.env.NEXT_PUBLIC_REFRESH_TOKEN_NAME || 'refresh-token';
const LOGIN_REDIRECT_URL = process.env.NEXT_PUBLIC_ADMIN_LOGIN_URL as string;
const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_API_URL as string;
const API_KEY = process.env.NEXT_PUBLIC_BASE_API_KEY as string;
const APP_URL = process.env.NEXT_PUBLIC_APP_URL as string;

export async function middleware(request: NextRequest) {
  console.warn('========= START MIDDLEWARE =========');
  console.warn('Request URL:', request.url);
  console.warn('Token Names:', { ACCESS_TOKEN_NAME, REFRESH_TOKEN_NAME });

  // ตรวจสอบ token จาก URL และ cookies
  const urlToken = request.nextUrl.searchParams.get('token');
  const cookieToken = request.cookies.get(ACCESS_TOKEN_NAME);
  const refreshToken = request.cookies.get(REFRESH_TOKEN_NAME);

  // ถ้ามี token ใน URL (สำหรับ login จาก external source)
  if (urlToken) {
    console.warn('Found token in URL, processing login...');

    return await processUrlToken(urlToken);
  }

  // ถ้ามี token ใน cookie
  if (cookieToken) {
    console.warn('Validating access token from cookie...');

    // ตรวจสอบว่าเป็น internal token หรือ external token
    const isInternalToken = await validateInternalToken(cookieToken.value);

    if (isInternalToken) {
      console.warn('Internal token detected - allowing access');

      return NextResponse.next();
    } else {
      return await validateCookieToken(cookieToken.value, refreshToken?.value);
    }
  }

  // ถ้าไม่มี token ทั้งใน URL และ cookie
  console.warn('No tokens found - redirecting to login');

  return NextResponse.redirect(LOGIN_REDIRECT_URL);
}

// Helper function เพื่อประมวลผล URL token
async function processUrlToken(urlToken: string): Promise<NextResponse> {
  try {
    // ขอ access token จาก refresh token
    const refreshResponse = await fetch(`${API_BASE_URL}/users/v1/refresh`, {
      method: "POST",
      headers: {
        "API-KEY": API_KEY,
        "Authorization": `Bearer ${urlToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "refresh_token": urlToken
      })
    });

    if (!refreshResponse.ok) {
      console.warn('Refresh token failed:', refreshResponse.status);

      return NextResponse.redirect(LOGIN_REDIRECT_URL);
    }

    const refreshData = await refreshResponse.json();

    if (!refreshData.access_token) {
      console.warn('No access token received');

      return NextResponse.redirect(LOGIN_REDIRECT_URL);
    }

    // validate access token
    const validateResponse = await fetch(`${API_BASE_URL}/users/v1/validate/token`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${refreshData.access_token}`,
        "API-KEY": API_KEY
      }
    });

    if (!validateResponse.ok) {
      console.warn('Token validation failed');

      return NextResponse.redirect(LOGIN_REDIRECT_URL);
    }

    const validateResult = await validateResponse.json();

    if (!validateResult.isValid) {
      console.warn('Token is not valid');

      return NextResponse.redirect(LOGIN_REDIRECT_URL);
    }

    // Redirect พร้อมตั้งค่า cookies
    const redirectUrl = new URL('/dashboard', APP_URL);
    const response = NextResponse.redirect(redirectUrl);

    setCookies(response, refreshData.access_token, urlToken);

    return response;

  } catch (error) {
    console.error('URL token processing error:', error);

    return NextResponse.redirect(LOGIN_REDIRECT_URL);
  }
}

// Helper function เพื่อ validate cookie token
async function validateCookieToken(accessToken: string, refreshToken?: string): Promise<NextResponse> {
  try {
    // ตรวจสอบ access token
    const validateResponse = await fetch(`${API_BASE_URL}/users/v1/validate/token`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${accessToken}`,
        "API-KEY": API_KEY
      }
    });

    // ถ้า access token ใช้ได้ ให้ผ่าน
    if (validateResponse.ok) {
      return NextResponse.next();
    }

    // ถ้า access token หมดอายุ และมี refresh token
    if (refreshToken) {
      console.warn('Access token expired, attempting refresh...');

      const refreshResponse = await fetch(`${API_BASE_URL}/users/v1/refresh`, {
        method: "POST",
        headers: {
          "API-KEY": API_KEY,
          "Authorization": `Bearer ${refreshToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          "refresh_token": refreshToken
        })
      });

      if (refreshResponse.ok) {
        const refreshData = await refreshResponse.json();
        const response = NextResponse.next();

        // อัพเดท access token ใหม่
        setCookies(response, refreshData.access_token, refreshToken);

        return response;
      }
    }

    // ถ้าไม่สามารถ refresh ได้
    console.warn('Cannot refresh token, redirecting to login');

    return NextResponse.redirect(LOGIN_REDIRECT_URL);

  } catch (error) {
    console.error('Cookie token validation error:', error);

    return NextResponse.redirect(LOGIN_REDIRECT_URL);
  }
}

// Helper function เพื่อตรวจสอบ internal token
async function validateInternalToken(accessToken: string): Promise<boolean> {
  try {
    // แยกประเภท token โดยดูจาก JWT structure
    // Internal token จะมี payload ที่แตกต่างจาก external token

    const tokenParts = accessToken.split('.');

    if (tokenParts.length !== 3) {
      return false;
    }

    // Decode payload (ไม่ต้องตรวจสอบ signature ในขั้นนี้)
    const payload = JSON.parse(atob(tokenParts[1]));

    // ตรวจสอบว่าเป็น internal token โดยดูจาก issuer หรือ structure
    // External token จะมี iss: "https://identity.atgame-asia.com/realms/kol"
    // Internal token จะไม่มี iss นี้

    if (payload.iss && payload.iss.includes('identity.atgame-asia.com')) {
      // นี่คือ external token
      return false;
    }

    // ถ้าไม่มี iss หรือมี iss อื่น แสดงว่าเป็น internal token
    // สำหรับ internal token ให้ assume ว่าใช้ได้ (เพราะไม่มี validation endpoint)
    console.warn('Internal token detected from JWT structure');

    return true;

  } catch (error) {
    console.warn('Token parsing failed, assuming external token:', error);

    return false;
  }
}

// Helper function สำหรับตั้งค่า cookies
function setCookies(response: NextResponse, accessToken: string, refreshToken: string): void {
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const, // เปลี่ยนจาก 'none' เพื่อความปลอดภัย
    path: '/',

    // ไม่ตั้ง domain เพื่อให้ทำงานกับ subdomain ได้
  };

  response.cookies.set(ACCESS_TOKEN_NAME, accessToken, {
    ...cookieOptions,
    maxAge: 6 * 60 * 60 // 6 ชั่วโมง
  });

  response.cookies.set(REFRESH_TOKEN_NAME, refreshToken, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 // 7 วัน
  });
}

export const config = {
  matcher: [
    '/dashboard',
    '/dashboard/:path*'
  ]
}
