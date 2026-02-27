import React, { useState } from 'react';
import axios from 'axios';
import { User, Mail, Lock, Calendar, ChevronRight } from 'lucide-react';

const App = () => {
  const [formData, setFormData] = useState({
    FirstName: '', LastName: '', email: '', password: '', DOB: '', Gender: 'M'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8000/api/signup', formData);
      alert("Account Created Successfully! 🎉");
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong. Please try again.");
    }
  };

  // --- Inline Styles Objects for Jewelry Brand Theme ---
  const goldAccent = '#BFA162'; // 👈 Hamara Gold color!
  const darkBackground = '#121212'; // Deep Black
  const cardBackground = '#1E1E1E'; // Slightly Lighter Black/Grey

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      // Luxurious dark gradient
      background: `radial-gradient(circle at center, #2c2c2c 0%, ${darkBackground} 100%)`,
      padding: '20px',
      // Using a classic serif font for premium feel, falling back to sans-serif
      fontFamily: "'Playfair Display', serif, 'Segoe UI', serif"
    },
    card: {
      backgroundColor: cardBackground,
      border: `1px solid ${goldAccent}33`, // Transparent Gold border
      borderRadius: '8px', // Slightly sharper, more formal corners
      padding: '50px 40px',
      width: '100%',
      maxWidth: '480px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
      color: '#fff'
    },
    heading: {
      textAlign: 'center',
      fontSize: '36px',
      fontWeight: '600',
      color: goldAccent, // Golden heading
      marginBottom: '10px',
      letterSpacing: '1px' // Elegant spacing
    },
    subheading: {
      textAlign: 'center',
      color: '#A0A0A0', // Muted text
      marginBottom: '40px',
      fontSize: '16px',
      letterSpacing: '0.5px'
    },
    inputGroup: {
      position: 'relative',
      marginBottom: '20px'
    },
    input: {
      width: '100%',
      backgroundColor: '#262626', // Input background
      border: '1px solid #333', // Dark border
      borderRadius: '4px',
      padding: '14px 15px 14px 45px', // Spacious padding
      color: '#fff',
      outline: 'none',
      fontSize: '15px',
      boxSizing: 'border-box',
      transition: 'border-color 0.3s'
    },
    icon: {
      position: 'absolute',
      left: '15px',
      top: '14px',
      color: goldAccent, // Gold icons
      width: '20px',
      height: '20px'
    },
    button: {
      width: '100%',
      padding: '16px',
      backgroundColor: goldAccent, // Gold button
      color: '#121212', // Dark text on button
      border: 'none',
      borderRadius: '4px',
      fontSize: '16px',
      fontWeight: '700',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      transition: 'background-color 0.3s, transform 0.1s',
      letterSpacing: '1px',
      textTransform: 'uppercase', // All caps button text
      marginTop: '10px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>The Vault</h2>
        <p style={styles.subheading}>Register now for exclusive access.</p>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <User style={styles.icon} />
              <input name="FirstName" placeholder="FIRST NAME" onChange={handleChange} style={styles.input} />
            </div>
            <div style={{ position: 'relative', flex: 1 }}>
              <User style={styles.icon} />
              <input name="LastName" placeholder="LAST NAME" onChange={handleChange} style={styles.input} />
            </div>
          </div>

          <div style={styles.inputGroup}>
            <Mail style={styles.icon} />
            <input name="email" type="email" placeholder="EMAIL ADDRESS" onChange={handleChange} style={styles.input} />
          </div>

          <div style={styles.inputGroup}>
            <Lock style={styles.icon} />
            <input name="password" type="password" placeholder="PASSWORD" onChange={handleChange} style={styles.input} />
          </div>

          <div style={{ display: 'flex', gap: '15px', marginBottom: '30px' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Calendar style={styles.icon} />
              <input name="DOB" type="date" onChange={handleChange} style={styles.input} />
            </div>
            <div style={{ flex: '0.6', position: 'relative' }}>
                <select name="Gender" onChange={handleChange} style={{ ...styles.input, paddingLeft: '15px' }}>
                    <option value="M">Male</option>
                    <option value="F">Female</option>
                    <option value="O">Other</option>
                </select>
            </div>
          </div>

          <button 
            type="submit" 
            style={styles.button}
            onMouseOver={(e) => {
                e.target.style.backgroundColor = '#D4B87C'; // Lighter gold on hover
                e.target.style.transform = 'translateY(-1px)';
            }}
            onMouseOut={(e) => {
                e.target.style.backgroundColor = goldAccent;
                e.target.style.transform = 'translateY(0)';
            }}
          >
            Create My Account
            <ChevronRight size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default App;