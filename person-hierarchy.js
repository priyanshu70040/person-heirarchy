class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  
  introduce() {
    return `Hi, I'm ${this.name}, ${this.age} years old.`;
  }
}

class Student extends Person {
  constructor(name, age, grade) {
    super(name, age);
    this.grade = grade;
  }
  
  study() {
    return `${this.name} is studying in grade ${this.grade}.`;
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }
  
  teach() {
    return `${this.name} teaches ${this.subject}.`;
  }
}

// Usage
const student = new Student("Alice", 16, "10th");
const teacher = new Teacher("Mr. Smith", 35, "Math");

console.log(student.introduce());
console.log(student.study());
console.log(teacher.introduce());
console.log(teacher.teach());