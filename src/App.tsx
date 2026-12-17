import { Box, CssBaseline } from "@mui/material";
import Navbar from "./Components/AppNavbar";
import About from "./Components/Pages/About";
import DataHandling from "./Components/Pages/DataHandling";
import Index from "./Components/Pages/Main";

import { useSnapshot } from "valtio";
import { vars } from "./hooks/vars";

export default function App() {
  const componentVars = useSnapshot(vars);

  return (
    <>
      <CssBaseline />
      <Box
        sx={{
          height: "100%",
          display: "grid",
          gridTemplateRows: "auto 1fr auto",
          backgroundImage: `url(${componentVars.theme ? "darkBg.webp" : "lightBg.webp"})`,
          backgroundSize: "cover",
        }}
      >
        <Navbar />

        {componentVars.page === "Main" && <Index />}
        {componentVars.page === "Data Handling" && <DataHandling />}
        {componentVars.page === "About" && <About />}
      </Box>
    </>
  );
}
