import { Route, Routes } from "react-router-dom";
import "./App.css";
import ChangeState from "./components/ChangeState";
import Counter from "./components/Counter";
import Random from "./components/Random";
import ThemeToggle from "./components/ThemeToggle";
import Login from "./components/Login";
import Register from "./components/Register";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Random />
              <Counter />
              <ChangeState />
              <ThemeToggle />
            </>
          }
        />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </ErrorBoundary>
  );
}

export default App;