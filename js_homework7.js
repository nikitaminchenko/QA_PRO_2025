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

/*До @ дозволяєм тількм латинські літери, цифри, крапку, тире, від 1 до 60 символів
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



//homework 10.2
let reg2 = /^[^Aa]{6,}$/

console.log("Wonderful - ",reg2.test("Wonderful"),"\nJoyful - ",reg2.test("Joyful"),"\nHappiness - ",reg2.test("Happiness"),"\nTime - ",reg2.test("Time"),"\nTask - ",reg2.test("Task"),"\nApple - ",reg2.test("Apple"))

/*Результат виводу
Email клієнта номер 1 з масиву відповідає умовам валідації з завдання
Email клієнта номер 4 з масиву відповідає умовам валідації з завдання
Wonderful -  true 
Joyful -  true 
Happiness -  false 
Time -  false 
Task -  false 
Apple -  false
*/