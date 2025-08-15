
import React, { useEffect, useState } from 'react';
import './App.css';
import Dashboard from './Pages/Dashboard.jsx';

const GITHUB_USERNAME = 'saikoowluru2005';

function App() {
  const [repos, setRepos] = useState([]);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`)
      .then(res => res.json())
      .then(data => {
        setRepos(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      <Dashboard
        repos={repos}
        selectedSkill={selectedSkill}
        setSelectedSkill={setSelectedSkill}
        loading={loading}
      />
    </>
  );
}

export default App;
