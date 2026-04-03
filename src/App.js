import "./App.css";
import Header from "./components/Header";
import Main from "./components/Main";
import { useThemeContext } from "./examples/ThemeContext";

function App() {
  console.log(process.env.NODE_ENV);
  const { theme } = useThemeContext();
  return (
    <div className={`app ${theme==='light'? 'light' : 'dark'}`}>
        <Header />
        <Main />
      </div>
  );
}

export default App;
