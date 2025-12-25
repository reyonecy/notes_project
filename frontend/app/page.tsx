"use client";
import { registerUser } from "./services/api";
import "./globals.css";

function Home() {
  const test = async () => {
    await registerUser("tester3", "tester3@gmail.com", "testerpass3");
    alert("User Registered");
    console.log("clicked")
  };

  return (
    <>
      <button onClick={test} className="p-4 bg-blue-500">
        Register User
      </button>
    </>
  );
}

export default Home;
