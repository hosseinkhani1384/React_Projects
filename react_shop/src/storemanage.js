import {createStore,combineReducers} from "redux"
import { reducercount,reducercard } from "./reducer"

const ALLreducer = combineReducers({
  countState: reducercount,
  cardState:reducercard
});
const store = createStore(ALLreducer)
export default store