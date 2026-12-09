class Book {
  static instanceCount = 0;
  constructor(title, author) {
    this.title = title
    this.author = author
    Book.instanceCount++
  }

static getInstanceCount() {
    return Book.instanceCount;
  }
}

const book1 = new Book("qwere", "sdgsd");
const book2 = new Book("ERw", "qrqds");
console.log(Book.instanceCount); 

class Employee {
constructor(name, salary) {
  this.name = name
  this.salary = salary
  }



static createIntern(name) {
  const internSalary = 30000; 
  return new Employee(name, internSalary)
}}




const manager = new Employee("Влад", 542000); 
const intern = Employee.createIntern("Иван");
console.log(manager);
console.log(intern)


class MathUtils {
  constructor() {
  throw new Error("MathUtils содержит только статические методы и не может иметь экземпляры");
  }



  static sum(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) return 0;
  return numbers.reduce((acc, curr) => acc + curr, 0);
  }


  static average(numbers) {
    if (!Array.isArray(numbers) || numbers.length === 0) return 0;
    return MathUtils.sum(numbers) / numbers.length;
  }



  static max(numbers) {
    if (!Array.isArray(numbers) || numbers.length === 0) return undefined;
    return Math.max(...numbers);
  }
}
const data =[10,15,20,5
];
console.log("Сумма:", MathUtils.sum(data));         
console.log("Среднее:", MathUtils.average(data));   
console.log("Максимум:", MathUtils.max(data));      