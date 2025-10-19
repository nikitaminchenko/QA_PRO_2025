var arr = [
    {
        userName:"Test",
        lastName:"Test",
        email:"test.test@gmail.com"
    },
    {
        userName:"Dmitro",
        lastName:"Porohov",
        email:"dmitro.porohov@yahoo.com>"
    },
    {
        userName:"Andrii",
        lastName:"",
        email:"andrii@mail.ru" // Нам такі не підходять
    },
    {
        userName:"Dmitro",
        lastName:"Porohorenko",
        email:"dmitro.porohorenko@yahoo.com"
    },
]

/*До @ дозволяєм тількм латинські літери, цифри, крапку, тире і нижнє підкреслення від 1 до 60 символів
1 символ не може бути . или -
Не дозволяється .. або --
Останній перед @ не може бути . или -
Потім обовязково @, далі тільки gmail.com/yahoo.com */
let reg = /^(?![.-])(?!.*[.-]{2})[A-Za-z0-9.-]{1,60}(?<![.-])@(gmail\.com|yahoo\.com)$/;

let count = 0

//Показую тільки ті мейли, шо відповідають умовам валідації
for(let key of arr){
    count++
    if(reg.test(key.email)) console.log(`Email клієнта номер ${count} з масиву відповідає умовам валідації з завдання`)
}
