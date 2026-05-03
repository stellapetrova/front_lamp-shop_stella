import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <h3>Лампочки</h3>
          <p>Адрес: г. Москва, ул. Светлая, д. 15</p>
          <p>Телефон: +7 (800) 123-45-67</p>
          <p>Email: info@lamp-shop.ru</p>
          <p>Часы работы: Пн-Пт 9:00-18:00</p>
        </div>
        <div className="footer-section">
          <h3>Информация</h3>
          <ul>
            <li><Link to="/catalog">Каталог</Link></li>
            <li><Link to="/promos">Акции</Link></li>
            <li><Link to="/reviews">Отзывы</Link></li>
            <li><Link to="/contacts">Контакты</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Интернет-магазин «Лампочки». Все права защищены.</p>
      </div>
    </footer>
  )
}

export default Footer