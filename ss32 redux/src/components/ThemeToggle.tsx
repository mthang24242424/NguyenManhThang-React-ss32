import React from "react"
import { useSelector, useDispatch } from "react-redux"
import { TOGGLE_THEME } from "../redux/constants/type"

export default function ThemeToggle() {
  const theme = useSelector((state) => state.theme)
  const dispatch = useDispatch()

  const handleToggle = () => {
    dispatch({ type: TOGGLE_THEME })
  }

  return (
    <div
      style={{
        backgroundColor: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#000" : "#fff",
        minHeight: "10px",
        padding: "20px"
      }}
    >
      <h2>Chế độ hiện tại: {theme === "light" ? "Sáng" : "Tối"}</h2>
      <label>
        <input
          type="checkbox"
          checked={theme === "dark"}
          onChange={handleToggle}
        />
      </label>
    </div>
  )
}
