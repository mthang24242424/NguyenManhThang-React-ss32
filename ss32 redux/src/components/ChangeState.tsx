import React from "react"
import { useDispatch, useSelector } from "react-redux"
import { CHANGE } from "../redux/constants/type"

export default function ChangeState() {
  const company = useSelector((state) => state.change)
  const dispatch = useDispatch()

  const handleChange = () => {
    dispatch({ type: CHANGE})
  }

  return (
    <div>
      <h2>Change: {company}</h2>
      <button onClick={handleChange}>Change state</button>
    </div>
  )
}
