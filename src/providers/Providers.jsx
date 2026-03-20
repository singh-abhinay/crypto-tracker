import { Provider } from "react-redux";
import { store } from "../app/store";
import { AppProvider } from "../context/AppContext";

export default function Providers({ children }) {
  return (
    <AppProvider>
      <Provider store={store}>{children}</Provider>
    </AppProvider>
  );
}
