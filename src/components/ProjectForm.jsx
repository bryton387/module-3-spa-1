import { useEffect, useState } from 'react';

const ProjectForm = ({ onAddProject }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Web App',
    imageUrl: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!success) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setSuccess('');
    }, 3000);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [success]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }
    if (!formData.description.trim()) {
      setError('Description is required');
      return;
    }

    onAddProject({
      title: formData.title.trim(),
      description: formData.description.trim(),
      category: formData.category,
      image: formData.imageUrl.trim()
    });

    setFormData({
      title: '',
      description: '',
      category: 'Web App',
      imageUrl: ''
    });
    setSuccess('Project added successfully!');
  };

  return (
    <form onSubmit={handleSubmit} className="project-form">
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="category">Category:</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="Web App">Web App</option>
            <option value="Design">Design</option>
            <option value="Mobile">Mobile</option>
            <option value="Branding">Branding</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="description">Description:</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="imageUrl">Image URL (optional):</label>
        <input
          type="text"
          id="imageUrl"
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
          placeholder="https://example.com/project-image.jpg"
        />
      </div>
      {formData.imageUrl.trim() && (
        <div className="image-preview">
          <p>Live image preview</p>
          <img src={formData.imageUrl} alt="Project preview" />
        </div>
      )}
      <button type="submit">Add Project</button>
    </form>
  );
};

export default ProjectForm;
