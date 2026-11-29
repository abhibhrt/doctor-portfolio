import 'server-only'
import jwt from 'jsonwebtoken'
import { NextResponse } from 'next/server'

export function verifyAdminRequest(request) {
  const secret = process.env.JWT_SECRET
  if (!secret) {
    console.error('JWT_SECRET is not configured')
    return {
      admin: null,
      response: NextResponse.json(
        { success: false, message: 'Authentication is unavailable' },
        { status: 503 }
      ),
    }
  }

  const authorization = request.headers.get('authorization')
  const [scheme, token] = authorization?.split(' ') || []

  if (scheme !== 'Bearer' || !token) {
    return {
      admin: null,
      response: NextResponse.json(
        { success: false, message: 'Authorization required' },
        { status: 401 }
      ),
    }
  }

  try {
    const decoded = jwt.verify(token, secret, { algorithms: ['HS256'] })
    if (typeof decoded === 'string' || decoded.role !== 'admin') {
      return {
        admin: null,
        response: NextResponse.json(
          { success: false, message: 'Forbidden' },
          { status: 403 }
        ),
      }
    }

    return { admin: decoded, response: null }
  } catch {
    return {
      admin: null,
      response: NextResponse.json(
        { success: false, message: 'Invalid or expired token' },
        { status: 401 }
      ),
    }
  }
}

export default function requireAdmin(request) {
  return verifyAdminRequest(request).response
}
