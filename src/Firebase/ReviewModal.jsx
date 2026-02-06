// src/components/ReviewModal.jsx
import React, { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase.js";
import { toast } from 'sonner';

const ReviewModal = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    stars: 5,
    text: "",
    images: [],
  });
  const [uploading, setUploading] = useState(false);


  
  const handleChange = (e) => {
  const { name, value, files } = e.target;

  if (name === "images") {
    const selectedFiles = Array.from(files).slice(0, 5); // max 5 images
    setFormData((prev) => ({ ...prev, images: selectedFiles }));
  } else {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }
};




 const uploadImagesToCloudinary = async (imageFiles) => {
  const uploadPromises = imageFiles.map((image) => {
    const data = new FormData();
    data.append("file", image);
    data.append("upload_preset", "Odyssey");
    return fetch(import.meta.env.VITE_CLOUDINARY_KEY, {
      method: "POST",
      body: data,
    }).then((res) => res.json());
  });

  const results = await Promise.all(uploadPromises);
  return results.map((res) => res.secure_url);
};


  const handleSubmit = async (e) => {
  e.preventDefault();
  setUploading(true);

  let imageUrls = [];
  if (formData.images.length) {
    try {
      imageUrls = await uploadImagesToCloudinary(formData.images);
      toast.success('All images uploaded!');
    } catch (error) {
      toast.error('Image upload failed. Please try again.');
      console.error("Image upload error:", error);
      setUploading(false);
      return;
    }
  }

  try {
    await addDoc(collection(db, "reviews"), {
      name: formData.name,
      role: formData.role,
      stars: parseInt(formData.stars),
      text: formData.text,
      imageUrls: imageUrls,
      createdAt: serverTimestamp(),
    });
    toast.success('Review submitted successfully!');
    onClose();
  } catch (error) {
    console.error("Error adding review:", error);
  } finally {
    setUploading(false);
  }
};



  return (
     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md p-6 bg-white shadow-2xl rounded-xl">
        <h2 className="mb-4 text-2xl font-bold text-center text-gray-800">Submit Your Review</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={handleChange}
          />

          <input
            type="text"
            name="role"
            placeholder="Destination(e.g., Sikkim)"
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={handleChange}
          />

          <select
            name="stars"
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={handleChange}
            value={formData.stars}
          >
            {[5, 4, 3, 2, 1].map((star) => (
              <option key={star} value={star}>
                {star} Star{star > 1 ? "s" : ""}
              </option>
            ))}
          </select>

          <textarea
            name="text"
            placeholder="Your Review"
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows={4}
            onChange={handleChange}
          ></textarea>

          <input
            type="file"
            name="images"
            accept="image/*"
            multiple
            onChange={handleChange}
            className="w-full"
          />
          <p className="text-sm text-gray-500">You can upload up to 5 images.</p>


          <div className="flex justify-end pt-2 space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-800 transition bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading}
              className="px-4 py-2 text-white transition bg-blue-600 rounded hover:bg-blue-700"
            >
              {uploading ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReviewModal;
