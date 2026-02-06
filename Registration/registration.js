function registerUser() {
    let user = {
        login: prompt("Зарегистрируйтесь! Введите логин:"),
        mail: prompt("Введите почту:"),
        pass: prompt("Введите пароль:"),
        name: prompt("Введите ваше имя:"),
        age: prompt("Введите ваш возраст:"),
        sizes: {
            height: 182,
            width: 50
        },
        sayHi: function() {
            alert(`Привет, ${this.name}!`);
        }
    };
    alert("Регистрация прошла успешно!");
    return user;
}

function loginUser(users) {
    let attempts = 3; 
    while (attempts > 0) {
        let loginAttempt = prompt("Введите логин для входа:");
        let passAttempt = prompt("Введите пароль:");
        for (let i = 0; i < users.length; i++) {
            if (users[i].login === loginAttempt && users[i].pass === passAttempt) {
                alert("Успешный вход!");
                return users[i]; 
            }
        }
        attempts--;
        alert(`Неверный логин или пароль. Осталось попыток: ${attempts}`);
    }
    alert("Вы не смогли войти. Попробуйте позже.");
    return null;
}

function main() {
    let users = [];

    for (let i = 0; i < 2; i++) {
        let newUser = registerUser();
        users.push(newUser);
    }

    let currentUser = loginUser(users);
    if (currentUser) {
        currentUser.sayHi(); 
        
        currentUser.name = prompt("Введите ваше новое имя:");
        currentUser.age = prompt("Введите ваш новый возраст:");

        alert("Данные обновлены");
        console.log(currentUser);
    } else {
        alert("Авторизация не удалась");
    }

    function Person(name, age) {
        this.name = name;
        this.age = age;
        this.sayHello = function() {
            alert(`Привет, я ${this.name}`);
        };
    }
    
    let person1 = new Person("Алексей", 30);
    person1.sayHello();
}

main();