// otfiltrovat massiv obektov Tak, chtobiv nem tolko obekti s unikalnim znacheniem svoystvo name

const important = [
    { name: 'Klara', id: 12300340559 },
    { name: 'London', id: 748236895479 },
    { name: 'Klara', id: 223874346898 },
    { name: 'Toyota', id: 32434209808 },
    { name: 'London', id: 12093390309 }
];

const result = new Set();

const level = important.filter(item => {
    if (!result.has(item.name)) 
        {
            result.add(item.name);
            return true;
        }
        return false;
})

console.log(level);