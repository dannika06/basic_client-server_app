class Person {
  constructor(id, name, age) {
    this.id = id;
    this.name = name;
    this.age = age;
  }
}

const people = [];
let lastPersonId = 0;

const PersonModel = {
  create(name, age) {
    lastPersonId += 1;
    const person = new Person(lastPersonId, name, age);
    people.push(person);
    return person;
  },
  findAll() {
    return people;
  },
  findById(id) {
    return people.find(p => p.id === id);
  },
  update(id, name, age) {
    const p = people.find(x => x.id === id);
    if (p) {
      p.name = name;
      p.age = age;
    }
    return p;
  },
  delete(id) {
    const idx = people.findIndex(p => p.id === id);
    if (idx !== -1) return people.splice(idx, 1)[0];
    return null;
  }
};

module.exports = PersonModel;
