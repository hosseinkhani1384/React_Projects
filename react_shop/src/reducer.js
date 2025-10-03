export function reducercount(state = {count : 0},action){
    if (action.type == "increment"){
        return{count : state.count + 1}
    }else if (action.type == "decrement"){
        return{count : state.count - 1}
    }else{
        return state
    }
}
export function reducercard(state = [], action) {
    if (action.type === "addcard") {
        const existing = state.find(item => item.name === action.payload.name);
        
        return existing ? state.map(item => item.name === action.payload.name
                    ? { ...item, count: item.count + 1 }
                    : item
              )
            : [...state, { ...action.payload, count: 1 }];
    } else if (action.type === "removecard"){
                    return state.map(item => item.name === action.payload.name
                    ?{...item,count : item.count - 1}:item
              ).filter((item)=>item.count > 0)
    }else {
        return state;
    }
}
