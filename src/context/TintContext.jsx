import { createContext, useReducer } from 'react';
export const TINTS = [['Original', 0, '#ff3a5e', '#6aa8ff'], ['Hot Pink', 55, '#ff9e2c', '#ff4fa3'], ['Cyber Teal', -60, '#3dffd0', '#7a8cff']];
export const TintContext = createContext();
const reducer = (state, action) => {
  switch (action.type) {
    case 'SET': return { ti: action.value };
    default: return state;
  }
};
export const TintProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, { ti: +localStorage.getItem('tint') || 0 });
  return <TintContext.Provider value={{ ti: state.ti, dispatch }}>{children}</TintContext.Provider>;
};
