import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../Navbar/Navbar.jsx'
import Footer from '../Footer/Footer.jsx'
import styles from './Layout.module.css'

function Layout() {
  const [language, setLanguage] = useState('en')
  const location = useLocation()
  const isArabic = language === 'ar'

  return (
    <div className={styles.site} dir={isArabic ? 'rtl' : 'ltr'} lang={language}>
      <Navbar language={language} onToggleLanguage={() => setLanguage(isArabic ? 'en' : 'ar')} />
      <main className={styles.main} key={location.pathname}>
        <Outlet context={{ language, isArabic }} />
      </main>
      <Footer language={language} />
    </div>
  )
}

export default Layout
