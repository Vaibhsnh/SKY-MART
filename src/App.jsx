import React from "react";
import RegisterPage from "./pages/RegisterPage";
import { useState } from "react";
import LoginPage from "./pages/LoginPages";
const App = () => {
  const [checkRegister, setCheckRegister] = useState(false);

  return <div>{checkRegister ? <RegisterPage /> : <LoginPage />}</div>;
};

export default App;
