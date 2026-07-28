let isStudent = confirm('Ви студент?')

let isMentor = confirm('Ви ментор?')

if (isStudent === true) {
    let hasPaid = confirm('Ви оплатили навчання?')
    if (hasPaid === true) {
        const name = String(prompt("Ваше ім'я"))
        const surname = String(prompt("Ваше прізвище"))
        const specialty = String(prompt("Ваша спеціальність"))
        const course = Number(prompt("Ваш курс"))
        const GPA = Number(prompt("Ваш середній бал"))
        console.log('======Профіль студента======')
        console.log(`ПІ: ${name} ${surname}`)
        console.log('Спеціальність: ' + specialty)
        console.log('Курс: ' + course)
        console.log('Середній бал: ' + GPA)
        if (name && surname && specialty && course && GPA) {
            console.log('Доступ надано')
        } 
    }
}

console.log(typeof name, typeof surname, typeof specialty, typeof course, typeof GPA)