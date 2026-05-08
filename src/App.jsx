import { useEffect, useMemo, useState } from 'react';
import Hero from './components/Hero';
import PortfolioStats from './components/PortfolioStats';
import SectionCard from './components/SectionCard';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';
import FilterBar from './components/FilterBar';
import Footer from './components/Footer';
import initialProjects from './data/initialProjects';
import './App.css';

const STORAGE_KEY = 'portfolio-projects';

function App() {
  const [projects, setProjects] = useState(() => {
    const savedProjects = window.localStorage.getItem(STORAGE_KEY);

    if (!savedProjects) {
      return initialProjects;
    }

    try {
      return JSON.parse(savedProjects);
    } catch {
      return initialProjects;
    }
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOption, setSortOption] = useState('newest');

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  const categories = useMemo(
    () => [...new Set(projects.map((project) => project.category))].sort(),
    [projects]
  );

  const addProject = (project) => {
    setProjects((currentProjects) => [
      ...currentProjects,
      { ...project, id: Date.now(), addedAt: new Date().toISOString() }
    ]);
  };

  const removeProject = (id) => {
    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== id)
    );
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSortOption('newest');
  };

  const filteredProjects = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return [...projects]
      .filter((project) => {
        const matchesSearch =
          project.title.toLowerCase().includes(normalizedSearch) ||
          project.description.toLowerCase().includes(normalizedSearch);
        const matchesCategory =
          selectedCategory === 'All' || project.category === selectedCategory;

        return matchesSearch && matchesCategory;
      })
      .sort((firstProject, secondProject) => {
        if (sortOption === 'alphabetical') {
          return firstProject.title.localeCompare(secondProject.title);
        }

        const firstDate = new Date(firstProject.addedAt).getTime();
        const secondDate = new Date(secondProject.addedAt).getTime();

        return sortOption === 'oldest'
          ? firstDate - secondDate
          : secondDate - firstDate;
      });
  }, [projects, searchTerm, selectedCategory, sortOption]);

  return (
    <div className="App">
      <Hero
        totalProjects={projects.length}
        visibleProjects={filteredProjects.length}
      />
      <PortfolioStats
        totalProjects={projects.length}
        filteredProjects={filteredProjects.length}
        categoriesCount={categories.length}
      />
      <main className="app-main">
        <SectionCard
          title="Explore Projects"
          subtitle="Use the search, category, and sorting controls to browse your portfolio faster."
        >
          <FilterBar
            searchTerm={searchTerm}
            selectedCategory={selectedCategory}
            sortOption={sortOption}
            categories={categories}
            resultsCount={filteredProjects.length}
            onSearchChange={setSearchTerm}
            onCategoryChange={setSelectedCategory}
            onSortChange={setSortOption}
            onClearFilters={clearFilters}
          />
        </SectionCard>
        <SectionCard
          title="Add a Project"
          subtitle="Capture a title, summary, category, and optional image link for each piece of work."
        >
          <ProjectForm onAddProject={addProject} />
        </SectionCard>
        <SectionCard
          title="Project Gallery"
          subtitle="Each project card is removable, searchable, and organized to keep the portfolio easy to review."
        >
          <ProjectList
            projects={filteredProjects}
            onRemoveProject={removeProject}
          />
        </SectionCard>
        <Footer />
      </main>
    </div>
  );
}

export default App;
