import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useContext } from "react";
import { authContext } from "../../context/AuthContext";
import { DecodeFun } from "../../utils/decode-fun";
import { useQuery } from "@tanstack/react-query";
import { getNotifyCount } from "../../Notifications/apis/Notify.api";

export default function Navbar() {
  const context = useContext(authContext)
  if (!context)
    throw new Error('children not provided')

  const { user, setToken, setUser } = context

  const navigate = useNavigate()

  const { pathname } = useLocation();



  
      const {data:count} = useQuery({queryKey:['notifyCount'],queryFn:getNotifyCount})
  

  function logOut() {
    localStorage.removeItem('userToken')
    localStorage.removeItem('userData')
    setUser(null)
    setToken(null)
    navigate('/')
  }



  const displayName = user?.username || ''
  const displayEmail = user?.email || ''




  type IconName = 'feed' | 'profile' | 'notifications' | 'posts' | 'community' | 'saved'

  function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
    const icons: Record<IconName, React.ReactNode> = {
      feed: <><path d="M4 4h16v16H4z" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
      profile: <><circle cx="12" cy="8" r="3.5" /><path d="M5.5 20v-1.2a6.5 6.5 0 0 1 13 0V20z" /></>,
      notifications: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" /></>,
      posts: <><path d="M5 4h14v16H5zM2 7v14h14" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
      community: <><circle cx="9" cy="8" r="3" /><path d="M3.5 19v-1a5.5 5.5 0 0 1 11 0v1z" /><path d="M16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 4.8" /></>,
      saved: <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4z" />,
    }
    return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
  }
  return (
    <>
      <div className={`social-app${pathname === "/notifications" ? " notifications-page" : ""}`}>

        <header className="social-header">
          <div className="container header-inner flex justify-between">
            <NavLink className="social-brand" to="/feed" aria-label="Route Posts Feed">
              <span className="brand-badge">ROUTE</span><span>Route Posts</span>
            </NavLink>
            <nav className="header-nav" aria-label="Main navigation">
              <NavLink className={({ isActive }) => `header-link${isActive ? ' active' : ''}`} to="/feed"><Icon name="feed" /><span>Feed</span></NavLink>
              <NavLink className={({ isActive }) => `header-link${isActive ? ' active' : ''}`} to={`/profile/${DecodeFun()}`}><Icon name="profile" /><span>Profile</span></NavLink>
              <NavLink className={({ isActive }) => `header-link${isActive ? ' active' : ''}`} to="/notifications"><Icon name="notifications" /><span>Notifications</span><span className="notice-count"> {count?.data.unreadCount} </span></NavLink>
            </nav>
            <details className="account-menu-wrap">
              <summary className="account-chip" aria-label="Open account menu">
                <span className="account-avatar">{displayName.trim().charAt(0).toUpperCase()}</span>
                <span className="account-name">{displayName}</span>
                <span className="menu-glyph" aria-hidden="true">☰</span>
              </summary>
              <div className="account-dropdown">
                <div className="account-dropdown-details">
                  <Link to={`/profile/${DecodeFun()}`}>Profile</Link>
                  <span className="account-dropdown-email">{displayEmail}</span>
                </div>
                <div className="account-signout" onClick={logOut}>Sign out</div>
              </div>
            </details>
          </div>
        </header>




        {!/^\/profile(\/.*)?$/.test(pathname) && <div className="container social-content">
          <nav className="side-nav" aria-label="Feed navigation">
            <NavLink className={({ isActive }) => `side-link${isActive ? ' active' : ''}`} to="/feed"><Icon name="feed" />Feed</NavLink>
            <NavLink className={({ isActive }) => `side-link${isActive ? ' active' : ''}`} to="/myposts"><Icon name="posts" />My Posts</NavLink>
            <NavLink className={({ isActive }) => `side-link${isActive ? ' active' : ''}`} to="/community"><Icon name="community" />Community</NavLink>
            <NavLink className={({ isActive }) => `side-link${isActive ? ' active' : ''}`} to="/saved"><Icon name="saved" />Saved</NavLink>
          </nav>
        <main className="route-outlet"><Outlet /></main>
          <aside className="right-rail-space" aria-hidden="true" />
        </div>}
      </div>
    </>
  )
}


