import { useState } from "react";
import Button from "@mui/material/Button";
import "./App.css";

function App() {
  return (
    <>
      <div style={{ padding: 20 }}>
        <h1>Hola Material UI con Vite + React</h1>
        <Button variant="contained" color="primary">
          Presióname
        </Button>
      </div>
    </>
  );
}

export default App;
