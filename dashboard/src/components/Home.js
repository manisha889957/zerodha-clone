// import React from "react";

// import Dashboard from "./Dashboard";
// import TopBar from "./TopBar";

// const Home = () => {
//   return (
//     <>
//       <TopBar />
//       <Dashboard />
//     </>
//   );
// };

// export default Home;
import React, { useEffect, useState } from "react";
import axios from "axios";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import { API_URL } from "../config";
import { initAuth, authHeader, logout, redirectToLogin } from "../auth";

const Home = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = initAuth();
    if (!token) {
      redirectToLogin();
      return;
    }
    axios
      .get(`${API_URL}/me`, authHeader())
      .then((res) => setUser(res.data))
      .catch((err) => {
        if (err.response && err.response.status === 401) logout();
      });
  }, []);

  if (!user) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <>
      <TopBar user={user} />
      <Dashboard />
    </>
  );
};

export default Home;