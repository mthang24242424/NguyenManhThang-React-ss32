import { LOGIN } from "../constants/type";

export const login = (payload: { email: string }) => ({
  type: LOGIN,
  payload,
});