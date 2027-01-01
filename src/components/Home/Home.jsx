import { Link, useOutletContext } from 'react-router-dom'
import styles from './Home.module.css'

function Home() {
  const { isArabic } = useOutletContext()
  return (
    <section className={styles.home}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{isArabic ? 'مطوّر واجهات أمامية' : 'FRONTEND DEVELOPER'}</p>
        <h1>{isArabic ? <>إسلام<br /><em>مجدي.</em></> : <>ESLAM<br /><em>MAGDY.</em></>}</h1>
        <p className={styles.intro}>{isArabic ? 'أبني تجارب ويب عصرية ومتجاوبة باستخدام HTML وCSS وJavaScript وReact.' : 'Building modern, responsive web experiences with HTML, CSS, JavaScript, and React.'}</p>
        <div className={styles.actions}>
          <Link className={styles.primary} to="/projects">{isArabic ? 'المشاريع' : 'PROJECTS'} <span>↗</span></Link>
          <Link className={styles.secondary} to="/contacts">{isArabic ? 'تواصل' : 'CONTACT'} <span>↗</span></Link>
          <a className={styles.resume} href={`${import.meta.env.BASE_URL}portfolio/Eslam-Magdy-CV.pdf`} download>{isArabic ? 'تحميل السيرة الذاتية ↓' : 'DOWNLOAD CV ↓'}</a>
        </div>
      </div>
      <div className={styles.visual}>
        <span className={styles.visualIndex}>01 — 05</span>
        <div className={styles.photoFrame}><img src={`${import.meta.env.BASE_URL}portfolio/portrait.jpg`} alt={isArabic ? 'صورة إسلام مجدي' : 'Eslam Magdy'} /></div>
        <span className={styles.sideNote}>{isArabic ? 'أحوّل الأفكار إلى واجهات رقمية' : 'TURNING IDEAS INTO DIGITAL INTERFACES'}</span>
        <span className={styles.orbit} aria-hidden="true" />
      </div>
    </section>
  )
}

export default Home
