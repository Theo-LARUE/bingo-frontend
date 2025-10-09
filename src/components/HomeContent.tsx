"use client";

import { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";

export default function HomeContent() {
  const [cards, setCards] = useState(Array(6).fill(""));

  const handleChange = (index: number, value: string) => {
    const newCards = [...cards];
    newCards[index] = value;
    setCards(newCards);
  };

  const handleRandomize = () => {
    alert("Random à implémenter bientôt !");
  };

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        🎯 Crée ton Bingo
      </Typography>
      {cards.map((card, i) => (
        <TextField
          key={i}
          label={`Option ${i + 1}`}
          value={card}
          onChange={(e) => handleChange(i, e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        />
      ))}
      <Button
        variant="contained"
        color="primary"
        onClick={handleRandomize}
        disabled={cards.some((c) => !c)}
      >
        Générer le plateau
      </Button>
    </Box>
  );
}
