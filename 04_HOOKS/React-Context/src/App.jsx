import { ThemeContext } from './ThemeContext';
import Page  from './Page';
import './App.css'
import ThemeProvider from './ThemeProvider';
 
function App() {
  

  return (
    <>
      <ThemeProvider>
        <Page />
      </ThemeProvider>
    </>
  )
}

export default App
