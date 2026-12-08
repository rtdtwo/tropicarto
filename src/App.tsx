import './App.css'
import { MantineProvider } from '@mantine/core';
import Shell from './components/Shell';
import { theme } from "./theme";

const App = () => {
  return (
    <MantineProvider theme={theme} forceColorScheme="dark">
      <Shell />
    </MantineProvider>
  );
}

export default App
