import { createContext, useContext, useState } from "react";

type ThemeProps = "light" | "dark";
type ThemeContextType = {
  theme: ThemeProps;
  setTheme: React.Dispatch<React.SetStateAction<ThemeProps>>;
};

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  setTheme: () => {},
});

export const useThemeContext = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }: { children?: React.ReactNode }) => {
  const [theme, setTheme] = useState<ThemeProps>("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
