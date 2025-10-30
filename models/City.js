class City {
  constructor(id, name, capital, population) {
    this.id = id;
    this.name = name;
    this.capital = !!capital;
    this.population = population;
  }
}

const cities = [];
let lastCityId = 0;

const CityModel = {
  create(name, capital, population) {
    lastCityId += 1;
    const city = new City(lastCityId, name, capital, population);
    cities.push(city);
    return city;
  },
  findAll() {
    return cities;
  },
  findById(id) {
    return cities.find(c => c.id === id);
  },
  update(id, name, capital, population) {
    const c = cities.find(x => x.id === id);
    if (c) {
      c.name = name;
      c.capital = !!capital;
      c.population = population;
    }
    return c;
  },
  delete(id) {
    const idx = cities.findIndex(c => c.id === id);
    if (idx !== -1) return cities.splice(idx, 1)[0];
    return null;
  }
};

module.exports = CityModel;
