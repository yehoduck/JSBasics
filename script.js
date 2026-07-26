const price = Number(prompt('Введіть ціну.'))
const amount = Number(prompt('Введіть кількість'))
if (price && amount >= 1) {
    alert('Вартість замовлення: ' + price * amount)
} else {
    alert('Виникла помилка.')
}