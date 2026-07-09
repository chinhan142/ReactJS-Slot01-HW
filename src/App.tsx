import React, { useState } from "react";
import WelcomeBanner from "./WelcomeBanner";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <>
      <WelcomeBanner isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
    </>
  );
}
