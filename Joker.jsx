import React, { useEffect, useState } from 'react';
import Button from '@mui/material/Button';
import './Joker.css'; // We'll add some CSS for animation

const Joker = () => {
  const [joke, setJoke] = useState({ setup: '', punchline: '' });
  const [fade, setFade] = useState(false);
  const URL = "https://official-joke-api.appspot.com/jokes/random";

  // Fetch first joke on mount
  useEffect(() => {
    getNewJoke();
  }, []);

  const getNewJoke = async () => {
    setFade(false); // Reset fade for animation
    const res = await fetch(URL);
    const jsonRes = await res.json();
    setTimeout(() => { // small delay to allow fade-in
      setJoke(jsonRes);
      setFade(true);
    }, 100);
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
      padding: "20px"
    }}>
      <h1 style={{ marginBottom: "30px", color: "#fff", textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}>
        Welcome to Zoya's Joker App 😄
      </h1>

      <div className={`joke-card ${fade ? 'fade-in' : ''}`}>
        <h2 style={{ color: "#ff6f61", marginBottom: "15px" }}>{joke.setup}</h2>
        <h3 style={{ color: "#4a90e2" }}>{joke.punchline}</h3>
      </div>

      <Button
        variant="contained"
        color="success"
        onClick={getNewJoke}
        startIcon={<i className="fa-solid fa-face-laugh-beam"></i>}
        style={{ fontWeight: "bold", padding: "10px 20px", marginTop: "20px" }}
      >
        Get New Joke
      </Button>
    </div>
  );
};

export default Joker;
