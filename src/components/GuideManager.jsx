import { useState } from 'react';

const dummyGuides = [
  { id: 1, name: 'Dr. A. Kumar', maheId: 'MAHE001', email: 'akumar@univ.edu' },
  { id: 2, name: 'Dr. S. Rao', maheId: 'MAHE002', email: 'srao@univ.edu' },
];

function GuideManager() {
  const [guides, setGuides] = useState(dummyGuides);
  const [search, setSearch] = useState('');
  const [newGuide, setNewGuide] = useState({ name: '', maheId: '', email: '' });

  const addGuide = () => {
    const id = Date.now();
    setGuides([...guides, { id, ...newGuide }]);
    setNewGuide({ name: '', maheId: '', email: '' });
  };

  const deleteGuide = (id) => {
    if (confirm("Cannot delete if guide has scholars. Proceed?")) {
      setGuides(guides.filter(g => g.id !== id));
    }
  };

  const filtered = guides.filter(g =>
    g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.maheId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Manage Guides</h2>

      <input
        type="text"
        placeholder="Search Guide..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filtered.map(guide => (
          <li key={guide.id}>
            {guide.name} ({guide.maheId}) - {guide.email}
            <button onClick={() => deleteGuide(guide.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <h3>Add a Guide</h3>
      <input
        placeholder="Name"
        value={newGuide.name}
        onChange={(e) => setNewGuide({ ...newGuide, name: e.target.value })}
      />
      <input
        placeholder="MAHE ID"
        value={newGuide.maheId}
        onChange={(e) => setNewGuide({ ...newGuide, maheId: e.target.value })}
      />
      <input
        placeholder="Email"
        value={newGuide.email}
        onChange={(e) => setNewGuide({ ...newGuide, email: e.target.value })}
      />
      <button onClick={addGuide}>Submit</button>
    </div>
  );
}

export default GuideManager;
