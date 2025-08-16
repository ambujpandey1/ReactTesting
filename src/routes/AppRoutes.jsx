// import React from "react";
// import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

// const AppRoutes = () => {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<div>🏠 Home Page</div>} />
//         <Route path="/about" element={<div>ℹ️ About Page</div>} />
//         <Route path="/services" element={<div>🛠 Services Page</div>} />
//         <Route path="/contact" element={<div>📞 Contact Page</div>} />
//       </Routes>
//     </Router>
//   );
// };

// export default AppRoutes;

import React from "react";
import { Routes, Route } from "react-router-dom";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<div>🏠 Home Page</div>} />
      <Route path="/about" element={<div>🏠about Page</div>} />
      <Route path="/services" element={<div>🏠 service Page</div>} />
      <Route path="/contact" element={<div>🏠 contact Page</div>} />
    </Routes>
  );
};

export default AppRoutes;
