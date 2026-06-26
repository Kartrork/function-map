const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(num => num *2);

console.log(doubled);

const numbers = [1, 2, 3, 4, 5];

const result = numbers.map(num => {
    if (num > 3) {
        return num * 2;
    }
    return num;
});

console.log(result);


const users = [
    {name: "Kaka", age: 60}, 
    {name: "Meng", age: 70}
];

const result = users.map(user => {
    return {
        ...user,
        status: user.age > 18? "Adult": "Minor"
    };
});

console.log(result);

const numbers = [1, 2, 3, 4, 5];

const result = [];

for (let i = 0; i < numbers.length; i++) {
    result.push(numbers[i]*2);
};

console.log(result)