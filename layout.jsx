
import './styles/globals.css'

export const metadata = {
  title: 'AI Shorts Studio',
  description: 'Prototype AI Shorts Editor'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
