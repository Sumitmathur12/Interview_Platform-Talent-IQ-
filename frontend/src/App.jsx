import { SignInButton } from "@clerk/clerk-react";
import "./App.css";
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Welcome to Talent IQ</h1>
      <SignInButton />
    </>
  );
}

export default App;
