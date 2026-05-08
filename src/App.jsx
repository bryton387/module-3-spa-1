import { useState } from 'react';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';
import SearchBar from './components/SearchBar';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: 'Project Alpha', description: 'A sample project to demonstrate the portfolio.', image: '' },
    { id: 2, title: 'Project Beta', description: 'Another sample project with more details.', image: '' }
  ]);
  const [searchTerm, setSearchTerm] = useState('');

  const addProject = (project) => {
    setProjects((currentProjects) => [
      ...currentProjects,
      { ...project, id: Date.now() }
    ]);
  };

  const removeProject = (id) => {
    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== id)
    );
  };

  const clearSearch = () => {
    setSearchTerm('');
  };

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <header className="App-header">
        <h1>My Portfolio</h1>
      </header>
      <main>
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onClearSearch={clearSearch}
        />
        <ProjectForm onAddProject={addProject} />
        <ProjectList projects={filteredProjects} onRemoveProject={removeProject} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
