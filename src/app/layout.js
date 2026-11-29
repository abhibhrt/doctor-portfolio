import './globals.css'
import { Geist, Geist_Mono } from 'next/font/google'
import Navbar from './components/navbar'
import Footer from './components/footer'
import Alert from './components/alert'
import { AlertProvider } from './hooks/useAlert'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
  preload: true,
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata = {
  title: {
    default: 'Dr. Jane Doe | Sample Physician Portfolio',
    template: '%s | Dr. Jane Doe',
  },
  description:
    'A fictional sample physician portfolio. Profile details, services, credentials, awards, and contact information are placeholders for demonstration.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900 scroll-smooth`}
      >
        <Navbar />
        <AlertProvider>
          <Alert />
          <main className="min-h-screen">{children}</main>
        </AlertProvider>
        <Footer />
      </body>
    </html>
  )
}
