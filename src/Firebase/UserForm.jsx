// import React, { useState } from 'react';
// import { db } from './firebase.js';
// import { collection, addDoc } from 'firebase/firestore';
// import { serverTimestamp } from 'firebase/firestore'; 

// const UserForm = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     message: ''
//   });

//   const handleChange = (e) => {
//     setFormData(prev => ({
//       ...prev,
//       [e.target.name]: e.target.value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await addDoc(collection(db, 'users'), {formData,
//          createdAt: serverTimestamp()
//         });
//       alert('✅ Query sent successfully');
//       setFormData({ name: '', email: '', phone: '', message: '' });
//     } catch (err) {
//       console.error('Error adding document:', err);
//       alert('❌ Failed to save');
//     }
//   };

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2>Add User</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Enter name"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         /><br /><br />

//         <input
//           type="email"
//           placeholder="Enter email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         /><br /><br />

//         <input
//           type="tel"
//           placeholder="Enter phone number"
//           name="phone"
//           value={formData.phone}
//           onChange={handleChange}
//           required
//         /><br /><br />

//         <textarea
//           placeholder="Enter message"
//           name="message"
//           value={formData.message}
//           onChange={handleChange}
//         ></textarea><br /><br />

//         <button type="submit">Save to Firebase</button>
//       </form>
//     </div>
//   );
// };

// export default UserForm;



















import React, { useState } from 'react';
import { db } from './firebase.js';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'; 

const UserForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, 'users'), {
        ...formData,
        createdAt: serverTimestamp()
      });
      alert('✅ Query sent successfully');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      console.error('Error adding document:', err);
      alert('❌ Failed to save');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Add User</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        /><br /><br />

        <input
          type="email"
          placeholder="Enter email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        /><br /><br />

        <input
          type="tel"
          placeholder="Enter phone number"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        /><br /><br />

        <textarea
          placeholder="Enter message"
          name="message"
          value={formData.message}
          onChange={handleChange}
        ></textarea><br /><br />

        <button type="submit">Save to Firebase</button>
      </form>
    </div>
  );
};

export default UserForm;
