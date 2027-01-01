import { useOutletContext } from 'react-router-dom'
import styles from './About.module.css'

function About() {
  const { isArabic } = useOutletContext()
  return (
    <section className={styles.page}>
      <p className={styles.eyebrow}>{isArabic ? '02 / نبذة عني' : '02 / ABOUT ME'}</p>
      <div className={styles.content}>
        <div className={styles.bio}>
          <h1>{isArabic ? <>مرحبًا، أنا<br /><em>إسلام مجدي.</em></> : <>Hi, I’m<br /><em>Eslam Magdy.</em></>}</h1>
          <p className={styles.lead}>{isArabic ? 'مطوّر واجهات أمامية شغوف ببناء تجارب ويب عصرية ومتجاوبة وسهلة الاستخدام.' : 'An aspiring frontend developer passionate about building modern, responsive, and user-friendly web experiences.'}</p>
          <p className={styles.copy}>{isArabic ? 'أعمل على تطوير مهاراتي في HTML وCSS وJavaScript وReact من خلال تنفيذ مشاريع عملية. وخبرتي السابقة في إدارة المبيعات وخدمة العملاء والعمليات تدعم مهاراتي في التواصل والعمل الجماعي وحل المشكلات.' : 'I’m growing my HTML, CSS, JavaScript, and React skills through hands-on projects. My background in sales management, customer relations, and business operations also brings strong communication, teamwork, and problem-solving skills.'}</p>
        </div>
        <aside className={styles.visual} aria-label={isArabic ? 'من الفكرة إلى الواجهة' : 'From idea to interface'}>
          <span className={styles.visualLabel}>{isArabic ? 'طريقتي في البناء / 001' : 'THE WAY I BUILD / 001'}</span>
          <span className={styles.codeMark} aria-hidden="true">&lt;/&gt;</span>
          <div className={styles.manifesto}>
            <span>{isArabic ? 'الفكرة تدخل' : 'IDEAS IN'}</span>
            <strong>{isArabic ? <>واجهات<br />تخرج</> : <>INTERFACES<br />OUT</>}</strong>
          </div>
          <div className={styles.stack}><span>HTML</span><span>CSS</span><span>JS</span><span>REACT</span></div>
          <span className={styles.corner} aria-hidden="true">↗</span>
        </aside>
      </div>
    </section>
  )
}

export default About
