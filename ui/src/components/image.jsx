import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/pages.css";
import { FaUpload } from "react-icons/fa";
import { BASE_URL } from "../config";

function ImageUpload({ accountId }) {
  const [file, setFile] = useState(null);
  const [images, setImages] = useState([]);

  // Fetch previously uploaded images
  useEffect(() => {
    if (!accountId) return;
    axios
      .get(`${ BASE_URL }/images/${accountId}`)
      .then((res) => setImages(res.data))
      .catch((err) => console.error("Fetch images error:", err));
  }, [accountId]);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a file");

    const formData = new FormData();
    formData.append("image", file);

    try {
      await axios.post(`${ BASE_URL }/upload/${accountId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Image uploaded successfully");
      // refresh
      const res = await axios.get(`${ BASE_URL }/images/${accountId}`);
      setImages(res.data);
    } catch (err) {
      console.error("Upload error:", err);
      alert("Failed to upload image");
    }
  };

  return (
   <div className="image-upload">
  <div className="uploaded-images">
    {images.map((img) => (
      <div key={img.id} className="image-wrapper">
        <img src={`${ BASE_URL }/${img.file_path}`} alt="Uploaded" />
      </div>
    ))}
  </div>
  <div className="upload-row">
    <input type="file" accept="image/png, image/jpeg" onChange={handleFileChange} />
    <button onClick={handleUpload}>
      <FaUpload />
    </button>
  </div>
</div>
  );
}

export default ImageUpload;
