import { useReducer } from "react";
import "./App.css";

type State = {
  count: number;
};
type Action = { type: "INCREMENT" } | { type: "DECREMENT" } | { type: "RESET" };

const initialState: State = {
  count: 0,
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };

    case "DECREMENT":
      return {
        count: state.count > 0 ? state.count - 1 : 0
      };

    case "RESET":
      return initialState;
    default:
      return state;
  }
};

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg text-center">
          <h1 className="text-2xl font-bold text-slate-800 mb-2">
            useReducer Counter
          </h1>
          <p className="text-slate-500 mb-6">
            Manage state using react useReducer
          </p>
          <div className="text-6xl font-bold text-blue-600 mb-8">
            {state.count}
          </div>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => dispatch({ type: "DECREMENT" })}
              className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-lg font-semibold"
            >
              - Decrease
            </button>
            <button
              onClick={() => dispatch({ type: "INCREMENT" })}
              className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold"
            >
              + Increase
            </button>
            <button
              onClick={() => dispatch({ type: "RESET" })}
              className="bg-slate-700 hover:bg-slate-800 text-white px-5 py-3 rounded-lg font-semibold"
            >
              Reset Counter
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
