import React from 'react'
import './ContactsPage.css'

function ContactsPage() {
  return (
    <div className="contacts-page">
      <div className="container">
        <h1>Контакты</h1>
        <div className="contacts-layout">
          <div className="contacts-info">
            <div className="info-card">
              <h2>Интернет-магазин «Лампочки»</h2>
              <div className="info-item">
                <span className="icon">📍</span>
                <div>
                  <strong>Адрес:</strong>
                  <p>г. Москва, ул. Светлая, д. 15</p>
                </div>
              </div>
              <div className="info-item">
                <span className="icon">📞</span>
                <div>
                  <strong>Телефон:</strong>
                  <p>+7 (800) 123-45-67</p>
                  <p>+7 (495) 123-45-67</p>
                </div>
              </div>
              <div className="info-item">
                <span className="icon">📧</span>
                <div>
                  <strong>Email:</strong>
                  <p>info@lamp-shop.ru</p>
                  <p>sales@lamp-shop.ru</p>
                </div>
              </div>
              <div className="info-item">
                <span className="icon">🕐</span>
                <div>
                  <strong>Часы работы:</strong>
                  <p>Понедельник — Пятница: 9:00 — 18:00</p>
                  <p>Суббота, Воскресенье: выходной</p>
                </div>
              </div>
            </div>
          </div>
          <div className="contacts-map">
            <div className="map-card">
              <h2>Схема проезда</h2>
              <div className="map-placeholder">
                <img src="/images/map-placeholder.png" alt="Карта проезда" />
              </div>
              <p>Метро «Светлая», выход к ул. Светлая, 5 минут пешком</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactsPage