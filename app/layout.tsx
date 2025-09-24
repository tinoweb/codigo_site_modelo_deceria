import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Script from 'next/script'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Delicatto Doceria - Doces Artesanais e Morango do Amor',
  description: 'Doces artesanais e o famoso Morango do Amor com entrega rápida e caprichada. Peça agora na Delicatto Doceria.',
  keywords: 'Delicatto Doceria,doces artesanais,morango do amor,delivery de doces,doceria online,chocolate gourmet',
  authors: [{ name: 'Delicatto Doceria' }],
  creator: 'Delicatto Doceria',
  publisher: 'Delicatto Doceria',
  robots: 'index, follow',
  canonical: 'https://delicattodoceria.pro',
  openGraph: {
    title: 'Delicatto Doceria - Doces Artesanais e Morango do Amor',
    description: 'Peça agora nossos doces artesanais e o irresistível Morango do Amor. Qualidade e sabor entregues na sua porta.',
    url: 'https://delicattodoceria.pro',
    siteName: 'Delicatto Doceria',
    locale: 'pt_BR',
    type: 'website',
    images: [
      {
        url: '/logo.webp',
        width: 1200,
        height: 630,
        alt: 'Delicatto Doceria - Doces e Morango do Amor',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Delicatto Doceria - Doces Artesanais e Morango do Amor',
    description: 'Doces artesanais e o famoso Morango do Amor com entrega rápida e caprichada. Peça já!',
    images: ['/logo.webp'],
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#dc5a2f',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        <link rel="canonical" href="https://delicattodoceria.pro" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#dc5a2f" />
      </head>
      <body className={inter.className}>
        {children}
        
        {/* UTMify Scripts */}
        <Script
          src="https://cdn.utmify.com.br/scripts/utms/latest.js"
          data-utmify-prevent-xcod-sck=""
          data-utmify-prevent-subids=""
          strategy="afterInteractive"
        />
        
        <Script
          id="utmify-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.pixelId = "6894d16b033b5d1c7d2a5d8e";
              var a = document.createElement("script");
              a.setAttribute("async", "");
              a.setAttribute("defer", "");
              a.setAttribute("src", "https://cdn.utmify.com.br/scripts/pixel/pixel.js");
              document.head.appendChild(a);
            `,
          }}
        />
      </body>
    </html>
  )
}
