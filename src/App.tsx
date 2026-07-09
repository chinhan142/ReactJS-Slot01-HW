import { useState, type FormEvent } from "react";
import LoginForm from "./LoginForm";

export default function App() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    if (!username.trim() || !password || username.includes(" ")) {
      setErrorMessage("Recheck your information!");
      return;
    }

    setErrorMessage("");
    console.log("Logged In State:", { username, password });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <LoginForm
        username={username}
        setUsername={setUsername}
        password={password}
        setPassword={setPassword}
        errorMessage={errorMessage}
        handleLogin={handleLogin}
      />
    </div>
  );
}
