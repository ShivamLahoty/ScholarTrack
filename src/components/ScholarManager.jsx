import { useState } from 'react';

function ScholarManager({ role }) {
  const dummyScholars = [
    {
      id: 1,
      regId: 'RS1001',
      regDate: '2023-08-01',
      title: 'AI in Healthcare',
      mode: 'Full time',
      category: 'Regular',
      orgName: 'Manipal University',
      email: 'student1@univ.edu',
      mobile: '9999999999',
      guideName: 'Dr. A. Kumar',
      guideEmail: 'akumar@univ.edu',
      dacList: [{ number: 1, expected: '2024-01-01', actual: '2024-01-05' }]
    }
  ];

  const [scholars, setScholars] = useState(dummyScholars);
  const [newScholar, setNewScholar] = useState({
    regId: '', regDate: '', title: '', mode: '', category: '',
    orgName: '', email: '', mobile: '', guideName: 'Dr. A. Kumar', guideEmail: 'akumar@univ.edu',
    dacList: []
  });
  const [search, setSearch] = useState('');

  const isEditable = role === 'RESEARCH_GUIDE';
  const isViewOnly = role === 'RESEARCH_SCHOLAR' || role === 'RESEARCH_CO_GUIDE';

  const addScholar = () => {
    const id = Date.now();
    setScholars([...scholars, { id, ...newScholar }]);
    setNewScholar({
      regId: '', regDate: '', title: '', mode: '', category: '',
      orgName: '', email: '', mobile: '', guideName: 'Dr. A. Kumar', guideEmail: 'akumar@univ.edu',
      dacList: []
    });
  };

  const filtered = scholars.filter(s =>
    s.regId.toLowerCase().includes(search.toLowerCase()) ||
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Manage Research Scholars</h2>

      <input
        type="text"
        placeholder="Search Scholar..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filtered.map(s => (
          <li key={s.id}>
            <b>{s.regId}</b> — {s.title} <br />
            Guide: {s.guideName} | DACs: {s.dacList.length}
          </li>
        ))}
      </ul>

      {isEditable && (
        <>
          <h3>Add Research Scholar</h3>
          <input placeholder="Registration ID" value={newScholar.regId}
            onChange={e => setNewScholar({ ...newScholar, regId: e.target.value })} />
          <input type="date" placeholder="Registration Date" value={newScholar.regDate}
            onChange={e => setNewScholar({ ...newScholar, regDate: e.target.value })} />
          <input placeholder="Research Title" value={newScholar.title}
            onChange={e => setNewScholar({ ...newScholar, title: e.target.value })} />
          <input placeholder="Mode (Part time/Full time)" value={newScholar.mode}
            onChange={e => setNewScholar({ ...newScholar, mode: e.target.value })} />
          <input placeholder="Category" value={newScholar.category}
            onChange={e => setNewScholar({ ...newScholar, category: e.target.value })} />
          <input placeholder="Organization Name" value={newScholar.orgName}
            onChange={e => setNewScholar({ ...newScholar, orgName: e.target.value })} />
          <input placeholder="Email" value={newScholar.email}
            onChange={e => setNewScholar({ ...newScholar, email: e.target.value })} />
          <input placeholder="Mobile" value={newScholar.mobile}
            onChange={e => setNewScholar({ ...newScholar, mobile: e.target.value })} />
          <input readOnly placeholder="Guide Name" value={newScholar.guideName} />
          <input readOnly placeholder="Guide Email" value={newScholar.guideEmail} />
          <button onClick={addScholar}>Add Scholar</button>
        </>
      )}

      {isViewOnly && <p style={{ textAlign: 'center' }}>🔒 You have view-only access</p>}
    </div>
  );
}

export default ScholarManager;
