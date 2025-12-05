// just for know this is number or not //
/*function isNumber(n) {
    return !isNaN(parseFloat(n)) && !isNaN(n - 0) }  */

// random numbers // 
/*function randomInteger(min,max) {
    let rand = min + Math.random() * (max + 1 - min);
    return Math.floor(rand); }  */

// Фрагмент 1: Список тарифов (Массив Объектов)
const tariffs = [
  {
    name: 'Старт',
    price: 9.999,
    features: ['Верстка по макету (до 2 страниц)','Адаптив под мобильные устройства', 'Чистый HTML5 + CSS (Flexbox, Grid)', 'Подключение простой формы заявки', 'Срок: 1–3 дня']
  },

  {
    name: 'Стандарт',
    price: 49.999,
    features: ['Верстка по макету (до 5 страниц)','Полная адаптивность + базовая оптимизация', 'JavaScript-логика: модальные окна, бургер-меню, табы, слайдеры', 'Подключение форм + базовая валидация', 'Срок: 4-7 дня']
  },

  {
    name: 'Продвинутый',
    price: 99.999,
    features: ['Верстка до 8 страниц','Продвинутый адаптив (ретина, сложные сетки)', 'JS-эффекты: анимации, плавные переходы, динамические элементы', 'AI-интеграция', 'Лёгкая оптимизация скорости', 'Срок:7-12 дней']
  }
]

    function filterAITariffs() {
    const aiTariffs = tariffs.filter(tariff => {
    return tariff.features.includes('AI-интеграция');
})

console.log(aiTariffs);
}

filterAITariffs();



















//console.log(tariffs[1].name); // Должно вывести "Премиум"

//const aiTariffs = tariffs.filter(function(tariff) {
    //return tariff.features.includes("AI-интеграция");
//});

//console.log(aiTariffs);