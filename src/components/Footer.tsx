export default function Footer() {
  return (
    <footer>
      <div className="social-links">
        <a href="https://www.facebook.com/TaiwanWalkForWildlife" target="_blank" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
        </a>
      </div>
      <div className="footer-contact">
        <p>📞 <a href="tel:0918832539">0918-832539</a></p>
        <p>✉️ <a href="mailto:taiwanwalkforwildlife@gmail.com">taiwanwalkforwildlife@gmail.com</a></p>
        <p>📍 臺北市文山區汀州路4段88號理學院大樓C202室</p>
      </div>
      <p>為野生動物而走行動聯盟 &copy; Walk for Wildlife Association</p>
    </footer>
  );
}
