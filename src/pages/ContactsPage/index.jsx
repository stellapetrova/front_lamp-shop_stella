import React from 'react'
import styles from './style.module.css'

function ContactsPage() {
  return (
    <div className={styles.contactsPage}>
      <div className="container">
        <h1 className={styles.pageTitle}>Контакты</h1>
        <div className={styles.contactsLayout}>
          <div className={styles.contactsInfo}>
            <div className={styles.infoCard}>
              <h2>Интернет-магазин «Лампочки»</h2>
              <div className={styles.infoItem}>
                <span className={styles.icon}>📍</span>
                <div>
                  <strong>Адрес:</strong>
                  <p>г. Москва, ул. Светлая, д. 15</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.icon}>📞</span>
                <div>
                  <strong>Телефон:</strong>
                  <p>+7 (800) 123-45-67</p>
                  <p>+7 (495) 123-45-67</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.icon}>📧</span>
                <div>
                  <strong>Email:</strong>
                  <p>info@lamp-shop.ru</p>
                  <p>sales@lamp-shop.ru</p>
                </div>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.icon}>🕐</span>
                <div>
                  <strong>Часы работы:</strong>
                  <p>Понедельник — Пятница: 9:00 — 18:00</p>
                  <p>Суббота, Воскресенье: выходной</p>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.contactsMap}>
            <div className={styles.mapCard}>
              <h2>Схема проезда</h2>
              <div className={styles.mapPlaceholder}>
                <img src="/images/map-placeholder.png" alt="Карта проезда" />
              </div>
              <p>Метро «Светлая», выход к ул. Светлая, 5 минут пешком</p>
              <div className={styles.routeInfo}>
                <span>🚇 Как добраться:</span>
                <ul>
                  <li>Выход №3 из метро</li>
                  <li>Прямо по ул. Светлая 500 м</li>
                  <li>Здание завода направо</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactsPage