const price = Number(prompt('Введіть ціну.'))
const amount = Number(prompt('Введіть кількість'))
let totalCost = price * amount
let discount = 0

if (totalCost >= 800) {
    discount = 5
} else if (totalCost >= 500) {
    discount = 3
}

totalCost = totalCost - (totalCost * discount / 100)

if (totalCost >= 1) {
    alert('Вартість замовлення: ' + totalCost)
} else {
    alert('Виникла помилка.')
}