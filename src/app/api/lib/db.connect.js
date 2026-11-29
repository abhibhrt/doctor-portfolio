import 'server-only'
import mongoose from 'mongoose'

const globalForMongoose = globalThis

const cached =
  globalForMongoose.mongoose ||
  (globalForMongoose.mongoose = { connection: null, promise: null })

export default async function dbConnect() {
  if (cached.connection && mongoose.connection.readyState === 1) {
    return cached.connection
  }

  if (mongoose.connection.readyState === 0 || mongoose.connection.readyState === 3) {
    cached.connection = null
    cached.promise = null
  }

  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error('MONGODB_URI is not configured')
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, { bufferCommands: false })
      .then((connection) => connection)
      .catch((error) => {
        cached.promise = null
        throw error
      })
  }

  cached.connection = await cached.promise
  return cached.connection
}
