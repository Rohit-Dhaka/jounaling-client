import React, { useState } from 'react';
import { UseMycontext } from '../../context/context';

const AddJournal = () => {
  const { addJournal } = UseMycontext();

  const [formdata, setFormdata] = useState({
    mood: "neutral",
    mistake: "",
    highlight: "",
    thoughts: "",
    image: null
  });

  const [preview, setPreview] = useState(null); // 👈 for showing image preview

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setFormdata({ ...formdata, image: file });

    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setPreview(previewUrl); // show preview
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("mood", formdata.mood);
      data.append("mistake", formdata.mistake);
      data.append("highlight", formdata.highlight);
      data.append("thoughts", formdata.thoughts);
      data.append("image", formdata.image);
      addJournal(data);

      setFormdata({
        mood: "neutral",
        mistake: "",
        highlight: "",
        thoughts: "",
        image: null
      });
      setPreview(null); // clear preview
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="py-10 bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-2xl mx-4">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Add Your Journal
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex  gap-4 items-center">
              <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 cursor-pointer bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* ✅ Image Preview */}
          {preview && (
            <div className="mt-4 flex justify-center">
              <img
                src={preview}
                alt="Preview"
                className="w-40 h-40 object-cover rounded-lg shadow-md border border-gray-200"
              />
            </div>
          )}
          </div>
          {/* Mood Dropdown */}
          <select
            value={formdata.mood}
            onChange={(e) => setFormdata({ ...formdata, mood: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="neutral">Neutral</option>
            <option value="happy">Happy</option>
            <option value="sad">Sad</option>
            <option value="angry">Angry</option>
            <option value="excited">Excited</option>
          </select>

          {/* Mistake */}
        

       {/* Highlight */}
<textarea
  placeholder="Highlight"
  value={formdata.highlight}
  onChange={(e) => setFormdata({ ...formdata, highlight: e.target.value })}
  className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
/>


          {/* Thoughts */}
          <textarea
            placeholder="Thoughts"
            value={formdata.thoughts}
            onChange={(e) => setFormdata({ ...formdata, thoughts: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          />
            <input
            type="text"
            placeholder="Mistake"
            value={formdata.mistake}
            onChange={(e) => setFormdata({ ...formdata, mistake: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Image Upload */}
        

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-300 font-semibold"
          >
            Add Journal
          </button>
        </form>
      </div>
    </section>
  );
};

export default AddJournal;
