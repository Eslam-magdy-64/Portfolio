import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

const labels = {
  en: { home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects', contacts: 'Contact', switch: 'عربي' },
  ar: { home: 'الرئيسية', about: 'نبذة', skills: 'المهارات', projects: 'المشاريع', contacts: 'تواصل', switch: 'EN' },
}

function Navbar({ language, onToggleLanguage }) {
  const text = labels[language]
  return (
    <header className={styles.navbar}>
      <NavLink className={styles.brand} to="/" aria-label={language === 'ar' ? 'الصفحة الرئيسية' : 'Portfolio home'}>
        <span className={styles.brandMark}>◈</span><span>ESLAM MAGDY<span className={styles.period}>.</span></span>
      </NavLink>
      <nav className={styles.links} aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}>
        <NavLink end to="/" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>{text.home}</NavLink>
        <NavLink to="/about" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>{text.about}</NavLink>
        <NavLink to="/skills" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>{text.skills}</NavLink>
        <NavLink to="/projects" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>{text.projects}</NavLink>
        <NavLink to="/contacts" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>{text.contacts}</NavLink>
      </nav>
      <button className={styles.languageButton} type="button" onClick={onToggleLanguage} aria-label={language === 'ar' ? 'Switch language to English' : 'تغيير اللغة إلى العربية'}>{text.switch}</button>
    </header>
  )
}

export default Navbar
