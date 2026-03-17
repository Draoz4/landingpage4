import './globals.css'

export const metadata = {
  title: 'Covexall — One Pump. Four Hours. You\'re Covered.',
  description: 'Covexall\'s patented microplatelet technology kills 99.9% of pathogens on contact and keeps killing for 4 hours. No alcohol. No reapplying. No dry hands.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
