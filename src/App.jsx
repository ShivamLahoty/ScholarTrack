import './App.css';
import { useState } from 'react';
import ScholarManager from './components/ScholarManager';
import GuideManager from './components/GuideManager';
import Login from './components/Login';

function App() {
  const [role, setRole] = useState('');

  if (!role) return <Login setRole={setRole} />;

  return (
    <div className="App">
      <h1>Logged in as: {role}</h1>

      {role === 'RESEARCH_COORDINATOR' && <GuideManager />}

      <hr />

      {(role === 'RESEARCH_GUIDE' || role === 'RESEARCH_COORDINATOR') && (
        <ScholarManager role={role} />
      )}
    </div>
  );
}

export default App;