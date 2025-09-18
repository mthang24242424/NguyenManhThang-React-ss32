import { REGISTER, LOGIN } from "../constants/type";

const initialState = { email: "", password: "" };

const accountReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case REGISTER:
      return { ...state, ...action.payload };
    case LOGIN:
      return { ...state, email: action.payload.email };
    default:
      return state;
  }
};

export default accountReducer;