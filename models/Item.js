class Item {
  constructor(id, name, description) {
    this.id = id;
    this.name = name;
    this.description = description;
  }
}

const items = [];
let lastId = 0;

const ItemModel = {
  create(name, description) {
    lastId += 1;
    const item = new Item(lastId, name, description);
    items.push(item);
    return item;
  },
  findAll() {
    return items;
  },
  findById(id) {
    return items.find(item => item.id === id);
  },
  update(id, name, description) {
    const item = items.find(item => item.id === id);
    if (item) {
      item.name = name;
      item.description = description;
    }
    return item;
  },
  delete(id) {
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      return items.splice(index, 1)[0];
    }
    return null;
  }
};

module.exports = ItemModel;
