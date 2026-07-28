const drink = [" ", "Чай", "Кава", "Сік", "Вода"]
const cost = [" ", "50 грн", "70 грн", "60 грн", "30 грн"]
alert("Меню: 1 - Чай. 2 - Кава. 3 - Сік. 4 - Вода.")
const order = Number(prompt("Виберіть напій"))

switch (order) {
    case 1:
        console.log('=====Замовлення=====')
        console.log(`Напій: ${drink[order]}`)
        console.log(`Ціна: ${cost[order]}`)
        break
    case 2:
        console.log('=====Замовлення=====')
        console.log(`Напій: ${drink[order]}`)
        console.log(`Ціна: ${cost[order]}`)
        break
    case 3:
        console.log('=====Замовлення=====')
        console.log(`Напій: ${drink[order]}`)
        console.log(`Ціна: ${cost[order]}`)
        break
    case 4:
        console.log('=====Замовлення=====')
        console.log(`Напій: ${drink[order]}`)
        console.log(`Ціна: ${cost[order]}`)
        break
    default:
        console.log('Некоректне значення')
}