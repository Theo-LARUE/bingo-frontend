import { ThemeProvider, CssBaseline } from "@mui/material";
import { render, RenderOptions } from "@testing-library/react";
import { ReactElement } from "react";
import { theme } from "@/theme/theme";

const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

const customRender = (ui: ReactElement, options?: RenderOptions) =>
  render(ui, { wrapper: AllTheProviders, ...options });

export * from "@testing-library/react";
export { customRender as render };
