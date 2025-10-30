import React, { useState, useEffect } from 'react';

export default function App() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [editing, setEditing] = useState({}); // { id: {name, description} }
  // People manager state
  const [peopleOpen, setPeopleOpen] = useState(false);
  const [people, setPeople] = useState([]);
  const [peopleLoading, setPeopleLoading] = useState(false);
  const [newPersonName, setNewPersonName] = useState('');
  const [newPersonAge, setNewPersonAge] = useState('');
  const [peopleEditing, setPeopleEditing] = useState({}); // { id: {name, age} }
  // City manager state
  const [citiesOpen, setCitiesOpen] = useState(false);
  const [cities, setCities] = useState([]);
  const [citiesLoading, setCitiesLoading] = useState(false);
  const [newCityName, setNewCityName] = useState('');
  const [newCityCapital, setNewCityCapital] = useState(false);
  const [newCityPopulation, setNewCityPopulation] = useState('');
  const [citiesEditing, setCitiesEditing] = useState({}); // { id: {name, capital, population} }

  useEffect(() => {
    if (open) fetchItems();
  }, [open]);

  useEffect(() => {
    if (peopleOpen) fetchPeople();
  }, [peopleOpen]);

  useEffect(() => {
    if (citiesOpen) fetchCities();
  }, [citiesOpen]);

  async function fetchItems() {
    setLoading(true);
    try {
      const res = await fetch('/api/items');
      if (res.ok) {
        const data = await res.json();
        setItems(data);
      }
    } finally {
      setLoading(false);
    }
  }

  async function createItem() {
    if (!newName.trim()) return;
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName, description: newDesc }),
    });
    if (res.ok) {
      const item = await res.json();
      setItems(prev => [...prev, item]);
      setNewName('');
      setNewDesc('');
    }
  }

  // People functions
  async function fetchPeople() {
    setPeopleLoading(true);
    try {
      const res = await fetch('/api/people');
      if (res.ok) {
        const data = await res.json();
        setPeople(data);
      }
    } finally {
      setPeopleLoading(false);
    }
  }

  async function createPerson() {
    if (!newPersonName.trim()) return;
    const payload = { name: newPersonName, age: newPersonAge ? parseInt(newPersonAge, 10) : undefined };
    const res = await fetch('/api/people', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const p = await res.json();
      setPeople(prev => [...prev, p]);
      setNewPersonName('');
      setNewPersonAge('');
    }
  }

  function startEditPerson(person) {
    setPeopleEditing(prev => ({ ...prev, [person.id]: { name: person.name, age: person.age } }));
  }

  function cancelEditPerson(id) {
    const next = { ...peopleEditing };
    delete next[id];
    setPeopleEditing(next);
  }

  function changeEditPerson(id, field, value) {
    setPeopleEditing(prev => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
  }

  async function saveEditPerson(id) {
    const payload = peopleEditing[id];
    if (!payload || !payload.name.trim()) return;
    const res = await fetch(`/api/people/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: payload.name, age: payload.age }),
    });
    if (res.ok) {
      const updated = await res.json();
      setPeople(prev => prev.map(p => (p.id === id ? updated : p)));
      cancelEditPerson(id);
    }
  }

  async function deletePerson(id) {
    const res = await fetch(`/api/people/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setPeople(prev => prev.filter(p => p.id !== id));
    }
  }

  // City functions
  async function fetchCities() {
    setCitiesLoading(true);
    try {
      const res = await fetch('/api/cities');
      if (res.ok) {
        const data = await res.json();
        setCities(data);
      }
    } finally {
      setCitiesLoading(false);
    }
  }

  async function createCity() {
    if (!newCityName.trim()) return;
    const payload = { name: newCityName, capital: newCityCapital, population: newCityPopulation ? parseInt(newCityPopulation, 10) : undefined };
    const res = await fetch('/api/cities', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const c = await res.json();
      setCities(prev => [...prev, c]);
      setNewCityName('');
      setNewCityCapital(false);
      setNewCityPopulation('');
    }
  }

  function startEditCity(city) {
    setCitiesEditing(prev => ({ ...prev, [city.id]: { name: city.name, capital: city.capital, population: city.population } }));
  }

  function cancelEditCity(id) {
    const next = { ...citiesEditing };
    delete next[id];
    setCitiesEditing(next);
  }

  function changeEditCity(id, field, value) {
    setCitiesEditing(prev => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
  }

  async function saveEditCity(id) {
    const payload = citiesEditing[id];
    if (!payload || !payload.name.trim()) return;
    const res = await fetch(`/api/cities/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: payload.name, capital: payload.capital, population: payload.population }),
    });
    if (res.ok) {
      const updated = await res.json();
      setCities(prev => prev.map(c => (c.id === id ? updated : c)));
      cancelEditCity(id);
    }
  }

  async function deleteCity(id) {
    const res = await fetch(`/api/cities/${id}`, { method: 'DELETE' });
    if (res.ok) setCities(prev => prev.filter(c => c.id !== id));
  }

  function startEdit(item) {
    setEditing(prev => ({ ...prev, [item.id]: { name: item.name, description: item.description } }));
  }

  function cancelEdit(id) {
    const next = { ...editing };
    delete next[id];
    setEditing(next);
  }

  function changeEdit(id, field, value) {
    setEditing(prev => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
  }

  async function saveEdit(id) {
    const payload = editing[id];
    if (!payload || !payload.name.trim()) return;
    const res = await fetch(`/api/items/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const updated = await res.json();
      setItems(prev => prev.map(i => (i.id === id ? updated : i)));
      cancelEdit(id);
    }
  }

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 20 }}>
      <h1>This is a React Client</h1>
      <hr />

      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => setOpen(o => !o)}>{open ? 'Close Item Manager' : 'Manage Items'}</button>
        <button onClick={() => setPeopleOpen(p => !p)}>{peopleOpen ? 'Close People Manager' : 'Manage People'}</button>
        <button onClick={() => setCitiesOpen(c => !c)}>{citiesOpen ? 'Close Cities Manager' : 'Manage Cities'}</button>
      </div>

      {open && (
        <div style={{ marginTop: 16 }}>
          <h2>Items</h2>
          {loading ? (
            <div>Loading...</div>
          ) : (
            <div>
              {items.length === 0 && <div>No items yet.</div>}
              {items.map(item => (
                <div key={item.id} style={{ border: '1px solid #ddd', padding: 8, marginBottom: 8 }}>
                  {editing[item.id] ? (
                    <div>
                      <input
                        value={editing[item.id].name}
                        onChange={e => changeEdit(item.id, 'name', e.target.value)}
                        placeholder="Name"
                      />
                      <br />
                      <textarea
                        value={editing[item.id].description}
                        onChange={e => changeEdit(item.id, 'description', e.target.value)}
                        placeholder="Description"
                        rows={3}
                        style={{ width: '100%' }}
                      />
                      <div style={{ marginTop: 8 }}>
                        <button onClick={() => saveEdit(item.id)}>Save</button>{' '}
                        <button onClick={() => cancelEdit(item.id)}>Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <strong>{item.name}</strong>
                      <div>{item.description}</div>
                      <div style={{ marginTop: 8 }}>
                        <button onClick={() => startEdit(item)}>Edit</button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <div style={{ marginTop: 16 }}>
            <h3>Create New Item</h3>
            <input
              value={newName}
              onChange={e => setNewName(e.target.value)}
              placeholder="Name"
              style={{ display: 'block', marginBottom: 8 }}
            />
            <textarea
              value={newDesc}
              onChange={e => setNewDesc(e.target.value)}
              placeholder="Description"
              rows={3}
              style={{ display: 'block', width: '100%', marginBottom: 8 }}
            />
            <button onClick={createItem}>Create</button>
          </div>
        </div>
      )}

      {peopleOpen && (
        <div style={{ marginTop: 24 }}>
          <h2>People</h2>
          {peopleLoading ? (
            <div>Loading...</div>
          ) : (
            <div>
              {people.length === 0 && <div>No people yet.</div>}
              {people.map(person => (
                <div key={person.id} style={{ border: '1px solid #ddd', padding: 8, marginBottom: 8 }}>
                  {peopleEditing[person.id] ? (
                    <div>
                      <input
                        value={peopleEditing[person.id].name}
                        onChange={e => changeEditPerson(person.id, 'name', e.target.value)}
                        placeholder="Name"
                      />
                      <br />
                      <input
                        value={peopleEditing[person.id].age ?? ''}
                        onChange={e => changeEditPerson(person.id, 'age', e.target.value)}
                        placeholder="Age"
                        style={{ width: 80 }}
                      />
                      <div style={{ marginTop: 8 }}>
                        <button onClick={() => saveEditPerson(person.id)}>Save</button>{' '}
                        <button onClick={() => cancelEditPerson(person.id)}>Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <strong>{person.name}</strong> <span style={{ marginLeft: 8 }}>Age: {person.age ?? '—'}</span>
                      <div style={{ marginTop: 8 }}>
                        <button onClick={() => startEditPerson(person)}>Edit</button>{' '}
                        <button onClick={() => deletePerson(person.id)}>Delete</button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <div style={{ marginTop: 16 }}>
            <h3>Create New Person</h3>
            <input
              value={newPersonName}
              onChange={e => setNewPersonName(e.target.value)}
              placeholder="Name"
              style={{ display: 'block', marginBottom: 8 }}
            />
            <input
              value={newPersonAge}
              onChange={e => setNewPersonAge(e.target.value)}
              placeholder="Age"
              style={{ display: 'block', width: 120, marginBottom: 8 }}
            />
            <button onClick={createPerson}>Create Person</button>
          </div>
        </div>
      )}

      {citiesOpen && (
        <div style={{ marginTop: 24 }}>
          <h2>Cities</h2>
          {citiesLoading ? (
            <div>Loading...</div>
          ) : (
            <div>
              {cities.length === 0 && <div>No cities yet.</div>}
              {cities.map(city => (
                <div key={city.id} style={{ border: '1px solid #ddd', padding: 8, marginBottom: 8 }}>
                  {citiesEditing[city.id] ? (
                    <div>
                      <input
                        value={citiesEditing[city.id].name}
                        onChange={e => changeEditCity(city.id, 'name', e.target.value)}
                        placeholder="City name"
                      />
                      <br />
                      <label>
                        <input type="checkbox" checked={!!citiesEditing[city.id].capital} onChange={e => changeEditCity(city.id, 'capital', e.target.checked)} /> Capital
                      </label>
                      <br />
                      <input
                        value={citiesEditing[city.id].population ?? ''}
                        onChange={e => changeEditCity(city.id, 'population', e.target.value)}
                        placeholder="Population"
                        style={{ width: 150 }}
                      />
                      <div style={{ marginTop: 8 }}>
                        <button onClick={() => saveEditCity(city.id)}>Save</button>{' '}
                        <button onClick={() => cancelEditCity(city.id)}>Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <strong>{city.name}</strong> <span style={{ marginLeft: 8 }}>{city.capital ? '(Capital)' : ''}</span>
                      <div>Population: {city.population ?? '—'}</div>
                      <div style={{ marginTop: 8 }}>
                        <button onClick={() => startEditCity(city)}>Edit</button>{' '}
                        <button onClick={() => deleteCity(city.id)}>Delete</button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <div style={{ marginTop: 16 }}>
            <h3>Create New City</h3>
            <input
              value={newCityName}
              onChange={e => setNewCityName(e.target.value)}
              placeholder="City name"
              style={{ display: 'block', marginBottom: 8 }}
            />
            <label style={{ display: 'block', marginBottom: 8 }}>
              <input type="checkbox" checked={newCityCapital} onChange={e => setNewCityCapital(e.target.checked)} /> Capital
            </label>
            <input
              value={newCityPopulation}
              onChange={e => setNewCityPopulation(e.target.value)}
              placeholder="Population"
              style={{ display: 'block', width: 200, marginBottom: 8 }}
            />
            <button onClick={createCity}>Create City</button>
          </div>
        </div>
      )}
    </div>
  );
}
