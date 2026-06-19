import React from 'react'
import Sidebar from '@/components/layout/Sidebar'
import TopNav from '@/components/layout/TopNav'
import SOSFloating from '@/components/ui/SOSFloating'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F8F9FA' }}>

      {/* Sidebar — solid black, no bg image */}
      <div style={{ position: 'relative', zIndex: 10, flexShrink: 0 }}>
        <Sidebar messageCount={0} />
      </div>

      {/* Main area — bg image only here, NOT behind sidebar */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        overflow: 'hidden', minWidth: 0,
        position: 'relative',
      }}>
        {/* Background image — scoped to main content only */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        }}>
          <img
            src="/dashboard-bg-light.png"
            alt=""
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover', objectPosition: 'right top',
              opacity: 0.35,
            }}
          />
        </div>

        {/* TopNav above bg */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <TopNav notificationCount={0} messageCount={0} />
        </div>

        {/* Page content above bg */}
        <main style={{
          flex: 1, overflowY: 'auto', padding: '24px',
          position: 'relative', zIndex: 1,
        }}>
          {children}
        </main>
      </div>

      <SOSFloating />
    </div>
  )
}
