import { CHANGE } from "../constants/type"

const initialState = "Rikkei Academy"

const changeReducer = (state = initialState, action) => {
  switch (action.type) {
    case CHANGE:
      return "RikkeiSoft"
    default:
      return state
  }
}

export default changeReducer
