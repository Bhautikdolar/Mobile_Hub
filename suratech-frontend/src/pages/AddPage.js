import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import './AddPage.css';

const AddPage = () => {
  const [mobile, setMobile] = useState({
    brand: '', model: '', storage_gb: '', description: '', price: '', image_url: ''
  });
  const [file, setFile] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      const fetchMobile = async () => {
        try {
          const res = await axios.get(`http://localhost:8800/api/mobile/${id}`);
          setMobile(res.data);
        } catch (err) {
          console.error(err);
        }
      };
      fetchMobile();
    }
  }, [id]);
  
  const upload = async () => {
    if (!file) return null;
    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await axios.post("http://localhost:8800/api/upload", formData);
      return res.data.imageUrl;
    } catch (err) {
      console.error("Image upload failed:", err);
      return "";
    }
  };

  const handleChange = e => {
    setMobile(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    let newImageUrl = mobile.image_url;
    if (file) {
      newImageUrl = await upload();
    }

    try {
      const payload = { ...mobile, image_url: newImageUrl };
      if (id) {
        await axios.put(`http://localhost:8800/api/mobile/${id}`, payload);
      } else {
        await axios.post('http://localhost:8800/api/mobile', payload);
      }
      navigate('/my-listings');
    } catch (err) {
        console.error(err);
        if (err.response) {
            alert(`Error: ${err.response.data.message}`);
        } else {
            alert("Network Error: Could not save listing.");
        }
    }
  };

  return (
    <div className="add-page">
      <h1>{id ? 'Edit Your Listing' : 'List Your Mobile Phone'}</h1>
      <form className="add-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Brand (e.g., Apple)" name="brand" value={mobile.brand || ''} onChange={handleChange} required />
        <input type="text" placeholder="Model (e.g., iPhone 12)" name="model" value={mobile.model || ''} onChange={handleChange} required />
        <input type="number" placeholder="Storage in GB (e.g., 128)" name="storage_gb" value={mobile.storage_gb || ''} onChange={handleChange} />
        <textarea placeholder="Description" name="description" value={mobile.description || ''} onChange={handleChange} required />
        <input type="number" placeholder="Price in ₹" name="price" value={mobile.price || ''} onChange={handleChange} required />
        <label htmlFor="image">Upload Image</label>
        <input type="file" id="image" onChange={e => setFile(e.target.files[0])} />
        <button type="submit">{id ? 'Update Listing' : 'Create Listing'}</button>
      </form>
    </div>
  );
};

export default AddPage;