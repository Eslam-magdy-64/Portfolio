import { useOutletContext } from 'react-router-dom'
import styles from './Projects.module.css'
import Reveal from '../Reveal/Reveal.jsx'

const projects = [
  { number: '01', name: 'Porsche 911 GT3 RS', type: 'Landing page', tech: 'HTML · CSS', image: 'porsche-gt3.png', href: 'https://eslam-magdy-64.github.io/Porsche-911-GT3/', en: 'A performance-led landing page showcasing the design, engine, and aerodynamics of the GT3 RS.', ar: 'صفحة هبوط تستعرض تصميم وأداء وديناميكا Porsche 911 GT3 RS.' },
  { number: '02', name: 'E.M Electronic Hub', type: 'E-commerce', tech: 'React', image: 'electronic-shop.png', href: 'https://eslam-magdy-64.github.io/E.M-ElectronicHub/', en: 'A modern electronics shopping experience with a clean interface and organized product browsing.', ar: 'تجربة تسوق إلكترونية بواجهة مرتبة وتصفح واضح للمنتجات.' },
  { number: '03', name: 'Product CRUD System', type: 'Product management', tech: 'HTML · CSS · JavaScript', image: 'product-crud.png', href: 'https://eslam-magdy-64.github.io/CRUD-System/', en: 'Create, search, update, and delete products with price calculations and browser storage.', ar: 'إضافة المنتجات والبحث عنها وتعديلها وحذفها مع حساب الأسعار والحفظ في المتصفح.' },
  {
    number: '04',
    name: 'Al-Mo’men Management System',
    type: 'Business dashboard',
    tech: 'React',
    screens: [
      { image: 'elmomen-dashboard.png', en: 'Al-Mo’men system dashboard', ar: 'لوحة نظام المؤمن الرئيسية' },
      { image: 'elmomen-daily-close.png', en: 'Daily closing screen', ar: 'شاشة تقفيل اليومية' },
      { image: 'elmomen-backup.png', en: 'Backup screen', ar: 'شاشة النسخ الاحتياطي' },
    ],
    href: null,
    en: 'A business operations dashboard for inventory, sales, invoices, expenses, and cash management.',
    ar: 'لوحة لإدارة المخزون والمبيعات والفواتير والمصروفات والخزينة.',
  },
]

function Projects() {
  const { isArabic } = useOutletContext()
  return (
    <section className={styles.page}>
      <div className={styles.heading}><div><p className={styles.eyebrow}>{isArabic ? '04 / أعمال مختارة' : '04 / SELECTED WORK'}</p><h1>{isArabic ? <>مشاريع<br /><em>مختارة.</em></> : <>Selected<br /><em>projects.</em></>}</h1></div><p className={styles.intro}>{isArabic ? 'مشاريع عملية في الواجهات وتطبيقات الويب.' : 'Hands-on work across frontend interfaces and web applications.'}</p></div>
      <div className={styles.grid}>
        {projects.map((project, index) => <Reveal as="article" className={styles.card} delay={index * 90} key={project.number}>
          <div className={styles.preview}>
            {project.screens ? <div className={styles.screenGallery}>
              <img className={styles.screenMain} src={`${import.meta.env.BASE_URL}portfolio/${project.screens[0].image}`} alt={isArabic ? project.screens[0].ar : project.screens[0].en} loading="lazy" />
              <img className={`${styles.screenDetail} ${styles.screenTop}`} src={`${import.meta.env.BASE_URL}portfolio/${project.screens[1].image}`} alt={isArabic ? project.screens[1].ar : project.screens[1].en} loading="lazy" />
              <img className={`${styles.screenDetail} ${styles.screenBottom}`} src={`${import.meta.env.BASE_URL}portfolio/${project.screens[2].image}`} alt={isArabic ? project.screens[2].ar : project.screens[2].en} loading="lazy" />
            </div> : <img src={`${import.meta.env.BASE_URL}portfolio/${project.image}`} alt={`${project.name} preview`} loading="lazy" />}
            <span className={styles.projectNumber}>{project.number}</span>
            {project.href && <a className={styles.open} href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`${isArabic ? 'فتح' : 'Open'} ${project.name}`}>↗</a>}
          </div>
          <div className={styles.info}><div><p className={styles.type}>{project.type}</p><h2>{project.name}</h2><p className={styles.description}>{isArabic ? project.ar : project.en}</p></div><span className={styles.tech}>{project.tech}</span></div>
          {project.href && <a className={styles.projectLink} href={project.href} target="_blank" rel="noopener noreferrer">{isArabic ? 'عرض المشروع' : 'VIEW PROJECT'} <span>↗</span></a>}
          {!project.href && <span className={styles.privateLabel}>{isArabic ? 'تطبيق محلي' : 'LOCAL APPLICATION'}</span>}
        </Reveal>)}
      </div>
    </section>
  )
}

export default Projects
