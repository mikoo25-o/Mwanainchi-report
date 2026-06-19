'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import BrandLogo from '@/components/ui/BrandLogo'
import { supabase } from '@/lib/supabase/client'
import { Mail, Lock, Eye, EyeOff, ShieldCheck, CheckCircle2, UserX } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPass, setShowPass] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', display: 'flex', overflow: 'hidden' }}>
      {/* Left branding panel */}
      <div className="hidden lg:flex" style={{
        width: '45%', flexDirection: 'column', justifyContent: 'space-between',
        padding: '48px', position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(160deg,#0a0a0a 0%,#1a0000 60%,#0a0a0a 100%)',
      }}>
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '180px', overflow: 'hidden', pointerEvents: 'none' }}>
          <svg viewBox="0 0 500 180" fill="none" width="100%" height="180">
            <defs><clipPath id="lc"><ellipse cx="60" cy="180" rx="480" ry="165"/></clipPath></defs>
            <g clipPath="url(#lc)" transform="rotate(-14,250,90)">
              <rect x="-30" y="30" width="600" height="28" fill="#0A0A0A"/>
              <rect x="-30" y="56" width="600" height="6" fill="white"/>
              <rect x="-30" y="60" width="600" height="54" fill="#C8102E"/>
              <rect x="-30" y="112" width="600" height="6" fill="white"/>
              <rect x="-30" y="116" width="600" height="28" fill="#006600"/>
            </g>
          </svg>
        </div>
        <div style={{ position: 'absolute', top: '30%', left: '-80px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle,rgba(200,16,46,0.1) 0%,transparent 70%)', pointerEvents: 'none' }} />

        <BrandLogo variant="dark" size="md" showTagline={true} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 800, fontSize: '32px', color: 'white', marginBottom: '16px', lineHeight: 1.2 }}>
            Justice starts with<br /><span style={{ color: '#C8102E' }}>your voice.</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', lineHeight: 1.7, maxWidth: '360px' }}>
            Every report matters. Every piece of evidence counts. Every Kenyan deserves justice.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '32px' }}>
            {[
              { icon: <ShieldCheck size={16} color="#4ade80" />, text: 'End-to-end encrypted reporting' },
              { icon: <UserX size={16} color="#4ade80" />, text: 'Anonymous reporting available' },
              { icon: <CheckCircle2 size={16} color="#4ade80" />, text: 'Verified legal professionals' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {item.icon}
                <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: '11px' }}>© 2024 Mwanainchi Report · Nairobi, Kenya</div>
      </div>

      {/* Right form panel */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', background: 'white', borderRadius: '24px 0 0 24px' }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <div className="lg:hidden" style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}>
            <BrandLogo variant="light" size="md" showTagline={true} />
          </div>

          <h1 style={{ fontFamily: "'Playfair Display',serif", fontWeight: 800, fontSize: '26px', marginBottom: '6px', color: '#0A0A0A' }}>
            Welcome back
          </h1>
          <p style={{ color: '#6B7280', fontSize: '13px', marginBottom: '28px' }}>
            Sign in to your secure Mwanainchi Report account
          </p>

          {error && (
            <div style={{ background: '#FEF2F2', border: '1px solid rgba(200,16,46,0.2)', borderRadius: '8px', padding: '10px 14px', marginBottom: '16px', fontSize: '13px', color: '#C8102E', display: 'flex', alignItems: 'center', gap: '7px' }}>
              <ShieldCheck size={14} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={15} color="#9CA3AF" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input type="email" required placeholder="you@example.com"
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px 10px 38px', border: '1.5px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', outline: 'none', fontFamily: 'inherit' }} />
              </div>
            </div>

            <div style={{ marginBottom: '8px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={15} color="#9CA3AF" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input type={showPass ? 'text' : 'password'} required placeholder="••••••••"
                  value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                  style={{ width: '100%', padding: '10px 40px 10px 38px', border: '1.5px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', outline: 'none', fontFamily: 'inherit' }} />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', display: 'flex' }}>
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <div style={{ textAlign: 'right', marginBottom: '22px' }}>
              <a href="#" style={{ color: '#C8102E', fontSize: '12px', textDecoration: 'none', fontWeight: 500 }}>Forgot Password?</a>
            </div>

            <button type="submit" disabled={loading} style={{
              width: '100%', background: loading ? '#E5E7EB' : '#C8102E',
              color: loading ? '#9CA3AF' : 'white', border: 'none', borderRadius: '8px',
              padding: '13px', fontWeight: 700, fontSize: '14px',
              cursor: loading ? 'not-allowed' : 'pointer', letterSpacing: '0.03em',
              fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            }}>
              {loading ? 'Signing in...' : 'SIGN IN'}
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '20px 0' }}>
              <div style={{ flex: 1, height: '1px', background: '#E5E7EB' }} />
              <span style={{ color: '#9CA3AF', fontSize: '12px' }}>or</span>
              <div style={{ flex: 1, height: '1px', background: '#E5E7EB' }} />
            </div>

            <div style={{ background: '#FEF2F2', border: '1px solid rgba(200,16,46,0.18)', borderRadius: '10px', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '22px', cursor: 'pointer' }}>
              <UserX size={18} color="#C8102E" />
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#374151' }}>Report Anonymously</div>
                <div style={{ fontSize: '11px', color: '#6B7280' }}>No account needed — your identity is protected</div>
              </div>
            </div>

            <p style={{ textAlign: 'center', fontSize: '13px', color: '#6B7280' }}>
              Don't have an account?{' '}
              <Link href="/auth/signup" style={{ color: '#C8102E', fontWeight: 700, textDecoration: 'none' }}>Create Account</Link>
            </p>
          </form>
        </div>
      </div>
      <style>{`input:focus { border-color: #C8102E !important; box-shadow: 0 0 0 3px rgba(200,16,46,0.1); }`}</style>
    </div>
  )
}
