export const loggerMiddleware =
  (store: any) => (next: any) => (action: any) => {
    // console.log("Action:", action.type);
    const result = next(action);
    // console.log("Next state:", store.getState());
    return result;
  };
