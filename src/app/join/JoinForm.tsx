'use client';

import styles from './page.module.css';

// 送出時不經伺服器，組成 mailto 連結開啟使用者的郵件程式
export default function JoinForm() {
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const value = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement).value;
    const name = value('name');
    const email = value('email');
    const phone = value('phone');
    const message = value('message');
    const interests = Array.from(form.querySelectorAll<HTMLInputElement>('input[type="checkbox"]:checked'))
      .map(checkbox => checkbox.value);

    let emailBody = `姓名：${name}\n`;
    emailBody += `電子郵件：${email}\n`;
    if (phone) emailBody += `電話：${phone}\n`;
    if (interests.length > 0) {
      emailBody += `\n參與方式：\n${interests.join('\n')}\n`;
    }
    emailBody += `\n留言：\n${message}`;

    const subject = encodeURIComponent('【加入我們】' + name);
    const body = encodeURIComponent(emailBody);
    window.location.href = `mailto:taiwanwalkforwildlife@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <form className={styles.joinForm} id="joinForm" onSubmit={onSubmit}>
      <div className={styles.formGroup}>
        <label htmlFor="name">姓名 <span className={styles.required}>*</span></label>{' '}
        <input type="text" id="name" name="name" required />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="email">電子郵件 <span className={styles.required}>*</span></label>{' '}
        <input type="email" id="email" name="email" required />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="phone">電話</label>{' '}
        <input type="tel" id="phone" name="phone" />
      </div>

      <div className={styles.formGroup}>
        <label>我想參與的方式：</label>
        <div className={styles.checkboxGroup}>
          <label><input type="checkbox" name="volunteer" value="志工服務" /> 志工服務</label>{' '}
          <label><input type="checkbox" name="event" value="活動參與" /> 活動參與</label>{' '}
          <label><input type="checkbox" name="donation" value="捐款支持" /> 捐款支持</label>{' '}
          <label><input type="checkbox" name="partnership" value="合作提案" /> 合作提案</label>{' '}
          <label><input type="checkbox" name="other" value="其他" /> 其他</label>
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="message">留言 <span className={styles.required}>*</span></label>
        <textarea id="message" name="message" required placeholder="請告訴我們您的想法或需求..."></textarea>
      </div>

      <button type="submit" className={styles.submitBtn}>送出</button>
    </form>
  );
}
