import { useOutletContext } from 'react-router-dom'
import styles from './Skills.module.css'
import Reveal from '../Reveal/Reveal.jsx'

const skills = [
  { name: 'HTML5', image: 'html.png', en: 'Semantic, accessible page structure', ar: 'بنية صفحات واضحة ودلالية' },
  { name: 'CSS3', image: 'css.png', en: 'Responsive layouts and polished styling', ar: 'تصميم متجاوب وتنسيق احترافي' },
  { name: 'JavaScript', image: 'javascript.png', en: 'Interactive behavior and dynamic UI', ar: 'تفاعلات وواجهات ديناميكية' },
  { name: 'React', image: 'react.png', en: 'Reusable components and app interfaces', ar: 'كومبوننتس قابلة لإعادة الاستخدام' },
  { name: 'Responsive Design', image: 'responsive-design.png', en: 'Interfaces that adapt across devices', ar: 'واجهات مناسبة لمختلف الأجهزة' },
]

function Skills() {
  const { isArabic } = useOutletContext()
  return (
    <section className={styles.page}>
      <p className={styles.eyebrow}>{isArabic ? '03 / المهارات' : '03 / SKILLS'}</p>
      <div className={styles.heading}><h1>{isArabic ? <>أدوات<br /><em>أستخدمها.</em></> : <>Tools I<br /><em>work with.</em></>}</h1><p>{isArabic ? 'تقنيات أستخدمها لبناء واجهات ويب عملية ومتجاوبة.' : 'The technologies I use to build practical, responsive web interfaces.'}</p></div>
      <div className={styles.grid}>
        {skills.map((skill, index) => <Reveal as="article" className={styles.skill} delay={index * 70} key={skill.name}><span className={styles.number}>0{index + 1}</span><img src={`${import.meta.env.BASE_URL}portfolio/${skill.image}`} alt="" /><div><h2>{skill.name}</h2><p>{isArabic ? skill.ar : skill.en}</p></div><span className={styles.arrow}>↗</span></Reveal>)}
        <Reveal as="article" className={`${styles.skill} ${styles.git}`} delay={skills.length * 70}><span className={styles.number}>06</span><i className={`${styles.gitIcon} fa-brands fa-github`} aria-hidden="true" /><div><h2>Git & GitHub</h2><p>{isArabic ? 'إدارة الإصدارات وتنظيم الكود' : 'Version control and code management'}</p></div><span className={styles.arrow}>↗</span></Reveal>
      </div>
    </section>
  )
}

export default Skills
