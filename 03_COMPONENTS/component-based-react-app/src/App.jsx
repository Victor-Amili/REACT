import './App.css'
import Button from './button.jsx'
import Footer from './Footer.jsx'
import Greetings from './Greetings.jsx'
import Header from './Header.jsx'
import SkillsList from './SkillsList.jsx'

function App() {

  const skills= ["React", "Spring", "MySQL", "Docker", "Html", "Javascript", "Vue", "Angular", "Java"];

  return (
    <>

    
    <Greetings name = "AMili  Victor" age = {23}/>
    <Greetings name = "Handsome" age = {20}/>
    <Button disabled={false} />
    <h1>My Skills</h1>
    <SkillsList skills= {skills}/>
    <Footer />
    <Header />
    </>
  )
}

export default App
