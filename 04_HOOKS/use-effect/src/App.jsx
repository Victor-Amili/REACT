import { Component, State } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Country from './Country';
import Pokemon from './Pokemon';


class App extends Component {
  // const [count, setCount] = useState(0)

  constructor(){
    super();

    this.state = {
      name: 'Victor',
    };
  }
  render() {
    return (
      <>
        <Country />
        <Pokemon />
      </>
    )
  }
}

export default App
