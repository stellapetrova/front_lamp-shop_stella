// Мок-данные для интернет-магазина лампочек

export const products = [
  {
    product_id: 1,
    title: "Лампа светодиодная LED 10W E27",
    description: "Светодиодная лампа с цоколем E27. Тёплый белый свет 2700K. Энергосберегающая, срок службы до 25000 часов.",
    price: 299.00,
    price_old: 399.00,
    quantity: 150,
    rating: 4.5,
    images: ["/images/led-10w.jpg"],
    category: "Бытовые",
    type: "Светодиодная",
    shape: "Грушевидная",
    socle: "E27",
    specs: {
      brightness: "1000 Лм",
      power: "10 Вт",
      color_temp: "2700K",
      size: "60x110 мм"
    }
  },
  {
    product_id: 2,
    title: "Лампа светодиодная LED 15W GU10",
    description: "Светодиодная лампа с цоколем GU10. Холодный белый свет 4000K. Идеально для офисных помещений.",
    price: 399.00,
    quantity: 85,
    rating: 4.8,
    images: ["/images/led-15w.jpg"],
    category: "Бытовые",
    type: "Светодиодная",
    shape: "Свеча",
    socle: "GU10",
    specs: {
      brightness: "1500 Лм",
      power: "15 Вт",
      color_temp: "4000K",
      size: "50x95 мм"
    }
  },
  {
    product_id: 3,
    title: "Лампа накаливания 60W E14",
    description: "Классическая лампа накаливания с цоколем E14. Тёплый мягкий свет. Подходит для бра и люстр.",
    price: 89.00,
    quantity: 200,
    rating: 4.0,
    images: ["/images/incandescent-60w.jpg"],
    category: "Бытовые",
    type: "Накаливания",
    shape: "Свеча",
    socle: "E14",
    specs: {
      brightness: "700 Лм",
      power: "60 Вт",
      color_temp: "2700K",
      size: "35x100 мм"
    }
  },
  {
    product_id: 4,
    title: "Лампа светодиодная LED 5W E27",
    description: "Компактная светодиодная лампа 5 Вт. Тёплый свет для прикроватных светильников.",
    price: 199.00,
    quantity: 300,
    rating: 4.3,
    images: ["/images/led-5w.jpg"],
    category: "Бытовые",
    type: "Светодиодная",
    shape: "Шар",
    socle: "E27",
    specs: {
      brightness: "450 Лм",
      power: "5 Вт",
      color_temp: "2700K",
      size: "45x80 мм"
    }
  },
  {
    product_id: 5,
    title: "Лампа для спецтехники LED 30W",
    description: "Прочная светодиодная лампа для спецтехники. Защита от вибраций и влаги.",
    price: 1290.00,
    quantity: 45,
    rating: 4.9,
    images: ["/images/spec-led-30w.jpg"],
    category: "Для спецтехники",
    type: "Светодиодная",
    shape: "Прямоугольная",
    socle: "H4",
    specs: {
      brightness: "3000 Лм",
      power: "30 Вт",
      color_temp: "5000K",
      size: "70x70x50 мм"
    }
  }
]

export const promos = [
  {
    promo_id: 1,
    name: "Весенняя распродажа",
    description: "Скидка 20% на все светодиодные лампы!",
    discount_percent: 20,
    start_date: "2026-04-01",
    end_date: "2026-04-30"
  },
  {
    promo_id: 2,
    name: "Спецпредложение для дома",
    description: "При покупке двух ламп — третья в подарок!",
    discount_percent: 33,
    start_date: "2026-04-15",
    end_date: "2026-05-15"
  }
]

export const reviews = [
  {
    review_id: 1,
    product_id: 1,
    user_email: "ivan@example.com",
    rating: 5,
    comment: "Отличная лампа! Очень яркая и экономичная. Рекомендую!",
    created_at: "2026-04-10T12:00:00Z"
  },
  {
    review_id: 2,
    product_id: 1,
    user_email: "maria@example.com",
    rating: 4,
    comment: "Хорошая лампа, свет тёплый. Немного дороговата.",
    created_at: "2026-04-12T14:30:00Z"
  },
  {
    review_id: 3,
    product_id: 2,
    user_email: "petr@example.com",
    rating: 5,
    comment: "Отличная яркость! Пользуюсь месяц, полет нормальный.",
    created_at: "2026-04-15T09:15:00Z"
  }
]

export const categories = [
  { category_id: 1, name: "Бытовые" },
  { category_id: 2, name: "Для спецтехники" }
]

export const socles = [
  { socle_id: 1, name: "E27" },
  { socle_id: 2, name: "E14" },
  { socle_id: 3, name: "GU10" },
  { socle_id: 4, name: "H4" }
]

// Генерация популярных товаров (первые 4)
export const popularProducts = products.slice(0, 4)

// Получение товара по ID
export const getProductById = (id) => {
  return products.find(p => p.product_id === parseInt(id))
}

// Получение отзывов для товара
export const getReviewsByProductId = (productId) => {
  return reviews.filter(r => r.product_id === productId)
}

// Получение среднего рейтинга товара
export const getAverageRating = (productId) => {
  const productReviews = getReviewsByProductId(productId)
  if (productReviews.length === 0) return 0
  const sum = productReviews.reduce((acc, r) => acc + r.rating, 0)
  return sum / productReviews.length
}