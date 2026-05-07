import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Early Warning — Monitor Payment Account Health',
  description: 'Get early warnings before your Stripe account is terminated. Monitor risk indicators, transaction patterns, and account health in real time.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2a6c8dc8-ce40-40b6-8da9-29ca3caf9cd4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
