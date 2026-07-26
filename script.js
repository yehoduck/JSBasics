const price = Number(prompt('Введіть ціну.'))
const amount = Number(prompt('Введіть кількість'))
let totalCost = price * amount
let discount = 0

if (totalCost >= 500) {
    discount = 3
} else if (totalCost >= 800) {
    discount = 5
}

if (price && amount >= 1) {
    alert('Вартість замовлення: ' + price * amount)
} else {
    alert('Виникла помилка.')
}