import React from "react";
import Navbar from "./component/Navbar";
import AppRoutes from "./routes/AppRoutes";
import "./index.css"; // Ensure Tailwind CSS is imported

const App = () => {
  return (
    <>
      <Navbar />
      <AppRoutes />
    </>
  );
};

export default App;
