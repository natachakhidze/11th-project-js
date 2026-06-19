// Task 1 - Student Class
class Student {
  constructor(name, surname, age) {
    this.name = name;
    this.surname = surname;
    this.age = age;
  }

  getInfo() {
    return `Name: ${this.name}, Surname: ${this.surname}, Age: ${this.age}`;
  }
}

const student1 = new Student("Nata", "Chakhidze", 17);
console.log(student1.getInfo());

// Task 2 - Car Class
class Car {
  constructor(brand, model, year) {
    this.brand = brand;
    this.model = model;
    this.year = year;
  }

  startEngine() {
    console.log("Engine has started");
  }

  getCarInfo() {
    return `Brand: ${this.brand}, Model: ${this.model}, Year: ${this.year}`;
  }
}

const car1 = new Car("Nissan", "Silvia S15", 1999);
car1.startEngine();
console.log(car1.getCarInfo());

// Task 3 - BankAccount Class
class BankAccount {
  constructor(ownerName, balance) {
    this.ownerName = ownerName;
    this.balance = balance;
  }

  deposit(amount) {
    this.balance += amount;
    console.log(`${amount} lari has been added to the account`);
  }

  withdraw(amount) {
    if (amount > this.balance) {
      console.log("Insufficient balance");
    } else {
      this.balance -= amount;
      console.log(`${amount} lari has been withdrawn`);
    }
  }

  checkBalance() {
    console.log(`Current balance: ${this.balance} lari`);
  }
}

const account1 = new BankAccount("Sandro", 1000);

account1.deposit(550);
account1.withdraw(300);
account1.checkBalance();
