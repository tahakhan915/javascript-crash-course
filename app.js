// const cool = true;
// let z = null;
// console.log(`my name is: ${z} and ${cool}`);

// const s = 'hello world';
// console.log(s.length);
// console.log(s.toUpperCase());

// console.log(s);
// console.log(s.toLowerCase());

// const w = 'technology, computers, it, code';
// console.log(w.split('t'));
// console.log(s.split(', '))
// const fruits = ['apple', 'mango'
// ]
// console.log(Array.isArray(fruits))
// console.log(fruits.indexOf('apple'))

// const numbers = new Array(1, 2, 3, "four");

// console.log(numbers)

// const array_fruits = ['apples', 'oranges'];
// array_fruits.unshift(1)

// console.log(array_fruits)
// console.log(array_fruits.pop())
// console.log(array_fruits)
// console.log(array_fruits.indexOf('apples'))
// console.log(array_fruits.push('banana'))
// console.log(array_fruits)
// console.log(Array.isArray(array_fruits))

// const person = {
//     name: 'taha',
//     id: 22,
//     address: {
//         city: 'karachi'
//     }
// }

// const {name, address:{city}} = person;


// console.log(name);
// console.log(city)


// const todos = [
//     {id: 1,
//     text: "Awesome",
//     state: true

//     },
//     {id: 2,
//     text: "Not Awesome",
//     state: true
    
//     },
//     {id: 3,
//     text: "Very Awesome",
//     state: false
    
//     }
// ]

// console.log(todos[0].text)


// const todosJSON = JSON.stringify(todos);
// console.log(todosJSON)


// for(let i = 0; i < todos.length; i++){
//     console.log(todos[i].text)
// }



// for(let i of todos){
//     console.log(i.id)
// }

// let i = 0;
// while(i < 7){
//     console.log(i);
//     i++;
// }



// todos.forEach(function(todo){
//     console.log(todo.text)
// })

// const todoText = todos.map((todo) => {
//     return todo.text
// })

// console.log(todoText)



// const filteredTodo = todos.filter(todo => todo.state === false).map(todo => todo.text);

// console.log(filteredTodo)



// // class Car {
// //   constructor(name, year) {
// //     this.name = name;
// //     this.year = year;
// //   }
// //   age() {
// //     const date = new Date();
// //     return date.getFullYear() - this.year;
// //   }
// // }

// // const myCar = new Car("Ford", 2014);

// // console.log(myCar)


// function Person(firstName, lastName, dob){
//     this.firstName = firstName;
//     this.lastName = lastName;
//     this.dob = new Date(dob);

// }


// Person.prototype.getBirthYear = function(){
//     return this.dob.getFullYear(); 
// }


// Person.prototype.getFullName = function(){
//     return `${this.firstName} ${this.lastName}`;
// } 


// const person1 = new Person('taha', 'khan', '4-10-2003')


// console.log(person1.getBirthYear())




function login(){
    
    const email = document.getElementById('input-email').value;
    const password = document.getElementById('input-password').value;
    const credentials = {
        
    }
    credentials[email] = password
    // console.log(credentials)
    // console.log(JSON.stringify(credentials))
    // console.log(JSON.stringify(password))
    
    if(localStorage.length === 0){
        localStorage.setItem(email, password)
        window.location.href = './about.html'


    }
    
    else if(localStorage.getItem(email) === password){
        window.location.href = './about.html'

    }

    // console.log(typeof(email))
    // console.log(typeof(password))

    email.value = ""
    password.value = ""


}


function logout(){
    window.location.href = './login.html'
    email.value = ''
    password.value = ''
}