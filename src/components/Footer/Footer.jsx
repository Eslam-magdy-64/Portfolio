import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

function Footer({ language }) {
  const isArabic = language === 'ar'
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.signature}>
        <strong>{isArabic ? 'إسلام مجدي' : 'ESLAM MAGDY'}<span>.</span></strong>
        <small>{isArabic ? `مطوّر واجهات أمامية · جميع الحقوق محفوظة © ${year}` : `FRONTEND DEVELOPER · © ${year} ALL RIGHTS RESERVED`}</small>
      </div>
      <nav className={styles.socials} aria-label={isArabic ? 'روابط التواصل الاجتماعي' : 'Social links'}>
        <a href="https://github.com/Eslam-magdy-64" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fa-brands fa-github" aria-hidden="true" /></a>
        <a href="https://www.linkedin.com/in/eslam-magdy-13074a202/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in" aria-hidden="true" /></a>
        <a href="https://wa.me/00201117499003" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp" aria-hidden="true" /></a>
      </nav>
      <Link className={styles.contact} to="/contacts">{isArabic ? 'تواصل معي' : 'LET’S TALK'} <span>↗</span></Link>
    </footer>
  )
}

export default Footer
