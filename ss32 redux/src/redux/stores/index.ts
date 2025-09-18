import {  createStore } from "redux"
import reducers from "../reducers"

//khởi tạo store
const store = createStore(reducers)

export default store

