let services = {
"стрижка": "60 грн",
"гоління": "80 грн",
"Миття голови": "100 грн",
"Сума послуг": function(){
   let serviceCost
   let totalServicesCost = 0
   for(let key in this){
    if(typeof this[key] === "string" && "0123456789".includes(this[key][0]) && this[key].includes(" грн")){  // Перевіряєм шо строка починається з цифри та має " грн"
        serviceCost = this[key].slice(0, this[key].indexOf(" грн"))
        totalServicesCost += parseFloat(serviceCost)
    }
    if(typeof this[key] === "number"){ // Просто якщо значення намбер
        serviceCost = this[key]
        totalServicesCost += serviceCost
    }
    if(typeof this[key] === "string" && !isNaN(+this[key])){ // Якщо значення стрінга, яку можна перетворити в намбер
        serviceCost = parseFloat(this[key])
        totalServicesCost += serviceCost
    }
    if(typeof this[key] !== "string" && typeof this[key] !== "number"){ // Якщо не значення не стрінга і не намбер
        totalServicesCost += 0
    }
   }
   let result = "Cума послуг дорінює: " + totalServicesCost + " грн."
   return result
},
"Місто": "Дніпро",
"Країна Україна": true,
"Одружений": null,
"minPrice": function() {
   let serviceCost
   let pricesObject = {}
   let pricesObjectKey = 1
   for(let key in this){
    if(typeof this[key] === "string" && "0123456789".includes(this[key][0]) && this[key].includes(" грн")){  // Перевіряєм шо строка починається з цифри та має " грн"
        serviceCost = parseFloat(this[key].slice(0, this[key].indexOf(" грн")))
        pricesObject[pricesObjectKey] = serviceCost
    }
    if(typeof this[key] === "number"){ // Просто якщо значення намбер
        serviceCost = this[key]
        pricesObject[pricesObjectKey] = serviceCost
    }
    if(typeof this[key] === "string" && !isNaN(+this[key])){ // Якщо значення стрінга, яку можна перетворити в намбер
        serviceCost = parseFloat(this[key])
        pricesObject[pricesObjectKey] = serviceCost
    }
    pricesObjectKey++
   }
   let minPrice = pricesObject['1']
   for(let num in pricesObject){
    if (pricesObject[num] < minPrice) minPrice = pricesObject[num];
   }
   return "Мінімальна послуга коштує: " + minPrice + " грн."
},
"maxPrice": function() {
   let serviceCost
   let pricesObject = {}
   let pricesObjectKey = 1
   for(let key in this){
    if(typeof this[key] === "string" && "0123456789".includes(this[key][0]) && this[key].includes(" грн")){  // Перевіряєм шо строка починається з цифри та має " грн"
        serviceCost = parseFloat(this[key].slice(0, this[key].indexOf(" грн")))
        pricesObject[pricesObjectKey] = serviceCost
    }
    if(typeof this[key] === "number"){ // Просто якщо значення намбер
        serviceCost = this[key]
        pricesObject[pricesObjectKey] = serviceCost
    }
    if(typeof this[key] === "string" && !isNaN(+this[key])){ // Якщо значення стрінга, яку можна перетворити в намбер
        serviceCost = parseFloat(this[key])
        pricesObject[pricesObjectKey] = serviceCost
    }
    pricesObjectKey++
   }
   let maxPrice = pricesObject['1']
   for(let num in pricesObject){
    if (pricesObject[num] > maxPrice) maxPrice = pricesObject[num];
   }
   return "Максимальна послуга коштує: " + maxPrice + " грн."
},
lastservice: 500
}

services["Розбити скло"] = "700 грн"
services["Розбити скло вдруге"] = "35"
services["Розбити скло втретє"] = 900
console.dir(services)
console.log(services["Сума послуг"](),services.minPrice(),services.maxPrice())


/*Результат виводу
{
  'стрижка': '60 грн',
  'гоління': '80 грн',
  'Миття голови': '100 грн',
  'Сума послуг': [Function: Сума послуг],
  'Місто': 'Дніпро',
  'Країна Україна': true,
  'Одружений': null,
  minPrice: [Function: minPrice],
  maxPrice: [Function: maxPrice],
  lastservice: 500,
  'Розбити скло': '700 грн',
  'Розбити скло вдруге': '35',
  'Розбити скло втретє': 900
}
Cума послуг дорінює: 2375 грн. Мінімальна послуга коштує: 35 грн. Максимальна послуга коштує: 900 грн.
*/