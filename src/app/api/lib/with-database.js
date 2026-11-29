import 'server-only'
import { NextResponse } from 'next/server'
import dbConnect from './db.connect'

export function withDatabase(handler) {
  return async (...args) => {
    try {
      await dbConnect()
      return await handler(...args)
    } catch (error) {
      console.error('API request failed:', error)
      return NextResponse.json(
        { success: false, message: 'The service is temporarily unavailable' },
        { status: 503 }
      )
    }
  }
}
