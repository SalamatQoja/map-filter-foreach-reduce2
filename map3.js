// poluchit noviy massiv coderjashiy elementi u kototrix dlina stroka bolshe 3

const numbers = ['tom', 'Brenarn', 'Columb', 'We', 'Monday'];

const result = numbers.filter(el => el.length > 3) .map(el => el);

console.log(result);