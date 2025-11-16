const student = {
    name: "Ivan",
    age: 21,
    skills: ["js", "css"]
};

const { name, age } = student;

console.log(name);
console.log(age);

const skill1 = student.skills[0];
const skill2 = student.skills[1];

console.log(skill1);
console.log(skill2);

function printStudent(student) {
    const { name, age } = student;
    console.log("Student " + name + ", age " + age);
}

printStudent(student);

function sumAndMultiply() {
    const first = arguments[0];
    let sum = 0;

    for (let i = 1; i < arguments.length; i++) {
        sum += arguments[i];
    }

    return sum * first;
}

console.log(sumAndMultiply(2, 5, 5, 3));

const arrayFirst = [4, 5, 6];
const arraySecond = [1, 2];
const arrayThird = [9, 10];
const arrayFourth = [3];
const arrayFiveth = [7, 8];

const result = [
    ...arraySecond,
    ...arrayFourth,
    ...arrayFirst,
    ...arrayFiveth,
    ...arrayThird
];

console.log(result);
