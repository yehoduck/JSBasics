let isStudent = confirm('Ви студент?')

if (isStudent) {
    let hasPaid = confirm('Ви оплатили навчання?')
    if (hasPaid) {
        const name = prompt("Ваше ім'я")
        const surname = prompt("Ваше прізвище")
        const specialty = prompt("Ваша спеціальність")
        const course = Number(prompt("Ваш курс"))
        const GPA = Number(prompt("Ваш середній бал"))
        console.log('======Профіль студента======')
        console.log(`ПІ: ${name} ${surname}`)
        console.log('Спеціальність: ' + specialty)
        console.log('Курс: ' + course)
        console.log('Середній бал: ' + GPA)
        console.log(typeof name, typeof surname, typeof specialty, typeof course, typeof GPA)
        if (name && surname && specialty && course && GPA) {
            alert('Доступ надано')
        } else {
            alert('У доступі відмовлено')
        }
    } else { 
        alert('У доступі відмовлено')
    }
} else {
    let isMentor = confirm('Ви ментор?')
    if (isMentor) {
        alert('Доступ надано')
    } else {
        alert('У доступі відмовлено')
    }
}

