import 'server-only'
import { NextResponse } from 'next/server'

export async function validateRequestBody(request, schema) {
  let body

  try {
    body = await request.json()
  } catch {
    return {
      data: null,
      response: NextResponse.json(
        { success: false, message: 'A valid JSON request body is required' },
        { status: 400 }
      ),
    }
  }

  const result = schema.safeParse(body)
  if (!result.success) {
    return {
      data: null,
      response: NextResponse.json(
        {
          success: false,
          message: result.error.issues[0]?.message || 'Invalid request data',
        },
        { status: 400 }
      ),
    }
  }

  return { data: result.data, response: null }
}
