

export const errorMiddleware = (store:any) => (next:any)=> (action:any)=>{
    if(action.type.includes("rejected")){
        console.log('Request failed',action.error);
    }
    return next(action);
    }