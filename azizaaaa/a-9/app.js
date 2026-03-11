//Object -> Array, Function

const students = ['Jasmina','Nozima','Guzaloy','Gulrux' ,'Mehriniso']
console.log(students[0]); //index orqali ulanish
console.log( students.length); //array uzunligini qaytaradi
console.log(students[students.length - 1]); //arrayning oxirgi elementini qaytaradi

//index yordamida array elementlarini o'zgartirish
students[1] = 'mahfuza'
console.log(students);

const strings = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

//for loop - takrorlash operatori

for(key of strings) {
    console.log(key * 2 );
    
}

for(key of strings) {
    if(key % 2 ==1)  console.log(key, 'toq son');
    else console.log(key, 'juft son');
    }

//modul %
console.log(5 % 2);




