import { ImageResponse } from 'next/og'
import { site } from '@/lib/site'

export const alt =
  'Langzio.com — a premium .COM domain for language technology, offered for acquisition'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: '#071426',
          color: '#f4f8ff',
          border: '1px solid #1d3655',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 5,
                width: 56,
                height: 56,
                borderRadius: 16,
                border: '1px solid rgba(80,217,232,0.4)',
              }}
            >
              <div style={{ width: 4, height: 14, borderRadius: 4, background: '#50d9e8' }} />
              <div style={{ width: 4, height: 28, borderRadius: 4, background: '#50d9e8' }} />
              <div style={{ width: 4, height: 20, borderRadius: 4, background: '#50d9e8' }} />
              <div style={{ width: 4, height: 10, borderRadius: 4, background: '#50d9e8' }} />
            </div>
            <div style={{ display: 'flex', fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>
              <span>langzio</span>
              <span style={{ color: '#50d9e8' }}>.</span>
              <span style={{ color: '#8090a8', fontWeight: 500 }}>com</span>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 18,
              letterSpacing: 3,
              color: '#50d9e8',
            }}
          >
            PREMIUM DOMAIN FOR ACQUISITION
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ fontSize: 82, fontWeight: 600, letterSpacing: -4, lineHeight: 1.02 }}>
            One name.
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 600,
              letterSpacing: -4,
              lineHeight: 1.02,
              color: '#8b82ff',
            }}
          >
            A world of languages.
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', maxWidth: 760, fontSize: 27, lineHeight: 1.4, color: '#a5b3c7' }}>
            A distinctive .COM identity for AI translation, language learning and multilingual
            communication.
          </div>
          <div style={{ display: 'flex', fontSize: 24, color: '#f4f8ff' }}>{site.domain}</div>
        </div>
      </div>
    ),
    size,
  )
}
