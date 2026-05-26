import { ImageResponse } from 'next/og'
 
export const runtime = 'edge'
 
export const alt = 'GoMenu - Your café menu as a website'
export const size = {
  width: 1200,
  height: 630,
}
 
export const contentType = 'image/png'
 
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 60,
          background: 'linear-gradient(135deg, #1a4d2e 0%, #2d7a4f 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          padding: '80px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '40px',
          }}
        >
          <div
            style={{
              fontSize: 80,
              fontWeight: 'bold',
            }}
          >
            GoMenu
          </div>
        </div>
        <div
          style={{
            fontSize: 40,
            textAlign: 'center',
            maxWidth: '900px',
            lineHeight: 1.4,
          }}
        >
          Your café menu as a website
        </div>
        <div
          style={{
            fontSize: 28,
            marginTop: '40px',
            opacity: 0.9,
          }}
        >
          QR Codes • Templates • Analytics
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
