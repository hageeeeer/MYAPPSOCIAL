import { useState } from 'react'
import LoginCom from '../auth/login/LoginCom'
import RegisterCom from '../auth/register/Register'
import '../../App.css'

type AuthView = 'login' | 'register' | 'reset'

const academyStats = [
  { value: '2012', label: 'FOUNDED' },
  { value: '40K+', label: 'GRADUATES' },
  { value: '50+', label: 'PARTNER COMPANIES' },
  { value: '5', label: 'BRANCHES' },
  { value: '20', label: 'DIPLOMAS AVAILABLE' },
]

export default function Home() {
  const [authView, setAuthView] = useState<AuthView>('login')

  return (
    <main className="auth-page">
      <div className="container auth-layout">
        <section className="intro-column" aria-labelledby="brand-title">
          <div className="brand-copy">
            <h1 id="brand-title">Route Posts</h1>
            <p className="brand-tagline">Connect with friends and the world around you on Route Posts.</p>
          </div>

          <section className="academy-card" aria-labelledby="academy-title">
            <p className="academy-eyebrow">ABOUT ROUTE ACADEMY</p>
            <h2 id="academy-title">Egypt's Leading IT Training Center Since 2012</h2>
            <p className="academy-description">
              Route Academy is the premier IT training center in Egypt, established in 2012. We specialize in delivering high-quality training courses in programming, web development, and application development. We've identified the unique challenges people may face when learning new technology and made efforts to provide strategies to overcome them.
            </p>
            <div className="academy-stats">
              {academyStats.map((stat) => (
                <div className="stat-card" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </section>
        </section>

        <section className="auth-card" aria-label="Account access">
          <div className="auth-tabs" role="tablist" aria-label="Choose an account action">
            <button
              className={authView !== 'register' ? 'auth-tab active' : 'auth-tab'}
              role="tab"
              aria-selected={authView !== 'register'}
              onClick={() => setAuthView('login')}
            >
              Login
            </button>
            <button
              className={authView === 'register' ? 'auth-tab active' : 'auth-tab'}
              role="tab"
              aria-selected={authView === 'register'}
              onClick={() => setAuthView('register')}
            >
              Register
            </button>
          </div>

          {authView === 'register' ? (
            <RegisterCom onLogin={() => setAuthView('login')} />
          ) : (
            <LoginCom
              mode={authView === 'reset' ? 'reset' : 'login'}
              onForgotPassword={() => setAuthView('reset')}
              onBackToLogin={() => setAuthView('login')}
            />
          )}
        </section>
      </div>
    </main>
  )
}
