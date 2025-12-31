// izvlech tolko imena iz massiva obektov

const numbers = [
    { name: 'Tom', age: 25 },
    { name: 'Sarah', age: 20 },
    { name: 'Chris', age: 18 },
    { name: 'Jane', age: 30 },
    { name: 'George', age: 16 },
];

const result = numbers.map(el => el.name );

console.log(result);