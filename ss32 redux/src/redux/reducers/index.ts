import { combineReducers } from "redux"
import randomReducer from "./random.reduct"
import profileReducer from "./profile.reducer";
import counterReducer from "./counter.reducer";
import userReducer from "./user.reducer";
import changeReducer from "./change.reducer";
import themeReducer from "./theme.reducer";

const reducers = combineReducers({
    counter: counterReducer,
    random: randomReducer,
    profile: profileReducer,
    user: userReducer,
    change: changeReducer,
    theme: themeReducer,
})

export default reducers;