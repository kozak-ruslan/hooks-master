import Checkbox from "@material-ui/core/Checkbox";
import { useThemeContext } from "../examples/ThemeContext";

export default function Header() {
  const { theme, setTheme } = useThemeContext();
  return (
    <header>
      <h1>React Hooks</h1>
      <Checkbox
        checked={theme === "light" ? true : false}
        name={theme}
        onChange={() =>
          setTheme((prev) => (prev === "light" ? "dark" : "light"))
        }
        style={{ color: "green" }}
      />
    </header>
  );
}
