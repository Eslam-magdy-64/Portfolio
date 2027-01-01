import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import styles from './Contacts.module.css'
import Reveal from '../Reveal/Reveal.jsx'

const formEndpoint = 'https://formspree.io/f/xeakdwlz'

function Contacts() {
  const { isArabic } = useOutletContext()
  const [status, setStatus] = useState('idle')
  const [isSending, setIsSending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setIsSending(true)
    setStatus('idle')

    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })

      if (!response.ok) throw new Error('Message could not be sent')

      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section className={styles.page}>
      <p className={styles.eyebrow}>{isArabic ? '05 / تواصل' : '05 / CONTACT'}</p>
      <h1>{isArabic ? <>عندك فكرة؟<br /><em>خلّينا نبنيها.</em></> : <>Have an idea?<br /><em>Let’s build it.</em></>}</h1>
      <p className={styles.copy}>{isArabic ? 'يسعدني أسمع عن مشروعك أو فرصة تعاون.' : 'I’d love to hear about your project or a potential collaboration.'}</p>
      <div className={styles.contactGrid}>
        <a href="mailto:eslammagdy64@gmail.com"><span>{isArabic ? 'البريد الإلكتروني' : 'EMAIL'}</span><strong>eslammagdy64@gmail.com</strong><b>↗</b></a>
        <a href="tel:+201117499003"><span>{isArabic ? 'الهاتف' : 'PHONE'}</span><strong dir="ltr">+20 111 749 9003</strong><b>↗</b></a>
        <a href="https://github.com/Eslam-magdy-64" target="_blank" rel="noopener noreferrer"><span>GITHUB</span><strong>Eslam-magdy-64</strong><b>↗</b></a>
        <a href="https://www.linkedin.com/in/eslam-magdy-13074a202/" target="_blank" rel="noopener noreferrer"><span>LINKEDIN</span><strong>{isArabic ? 'ملفي المهني' : 'My profile'}</strong><b>↗</b></a>
      </div>
      <Reveal className={styles.formBlock} delay={100}>
        <div className={styles.formHeading}><p className={styles.formEyebrow}>{isArabic ? 'ابدأ محادثة' : 'START A CONVERSATION'}</p><h2>{isArabic ? 'اكتبلي تفاصيل فكرتك.' : 'Tell me about your idea.'}</h2></div>
        <form className={styles.form} action={formEndpoint} method="POST" onSubmit={handleSubmit}>
          <label>{isArabic ? 'الاسم' : 'YOUR NAME'}<input type="text" name="name" placeholder={isArabic ? 'اسمك' : 'Your name'} autoComplete="name" required onChange={() => setStatus('idle')} /></label>
          <label>{isArabic ? 'رقم التليفون' : 'PHONE NUMBER'}<input type="tel" name="phone" placeholder="+20 111 234 5678" autoComplete="tel" dir="ltr" onChange={() => setStatus('idle')} /></label>
          <label>{isArabic ? 'البريد الإلكتروني' : 'YOUR EMAIL'}<input type="email" name="email" placeholder="you@example.com" autoComplete="email" required dir="ltr" onChange={() => setStatus('idle')} /></label>
          <label className={styles.messageField}>{isArabic ? 'الرسالة' : 'YOUR MESSAGE'}<textarea name="message" placeholder={isArabic ? 'احكيلي عن مشروعك...' : 'Tell me a little about your project...'} rows="4" required onChange={() => setStatus('idle')} /></label>
          <button type="submit" disabled={isSending}>{isSending ? (isArabic ? 'جارٍ الإرسال...' : 'SENDING...') : (isArabic ? 'إرسال الرسالة' : 'SEND MESSAGE')} <span>↗</span></button>
          {status === 'success' && <p className={`${styles.formStatus} ${styles.success}`} role="status">{isArabic ? 'وصلت رسالتك بنجاح، شكرًا لتواصلك!' : 'Your message was sent successfully. Thank you!'}</p>}
          {status === 'error' && <p className={`${styles.formStatus} ${styles.error}`} role="alert">{isArabic ? 'لم تصل الرسالة. حاول مرة أخرى بعد قليل.' : 'Your message could not be sent. Please try again.'}</p>}
        </form>
      </Reveal>
      <a className={styles.whatsapp} href="https://wa.me/00201117499003" target="_blank" rel="noopener noreferrer">{isArabic ? 'راسلني على واتساب ↗' : 'MESSAGE ME ON WHATSAPP ↗'}</a>
    </section>
  )
}

export default Contacts
