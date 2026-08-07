import '../src/index.css'

export const metadata = {
  title: 'GuitarLA',
  description: 'Tienda de guitarras'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  )
}
