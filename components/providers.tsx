'use client'

import { SessionProvider } from 'next-auth/react'
import { Toaster } from 'react-hot-toast'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#111111',
            color: '#FFFFFF',
          },
          success: {
            iconTheme: {
              primary: '#CC0000',
              secondary: '#FFFFFF',
            },
          },
        }}
      />
    </SessionProvider>
  )
}
