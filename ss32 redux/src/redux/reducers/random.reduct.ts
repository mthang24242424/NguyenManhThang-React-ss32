import { RANDOM } from "../constants/type";

type RandomTypes = {
        type: string;
        payload:number
}
const randomReducer = (state= [], action: RandomTypes) =>{
    switch (action.type) {
        case RANDOM:
            return [...state,action.payload]
        default:
            return state;
    } 
}

export default randomReducer