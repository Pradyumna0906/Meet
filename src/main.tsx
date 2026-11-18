import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// 💌 For the curious developer who opens the console:
console.log("%cconst us = forever;", "font:700 20px monospace;color:#f2a6c4");
console.log("%cIf you're reading this, you're exactly the kind of person who'd debug my heart. It still compiles with only you. ❤️", "color:#c9b6ff");

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
