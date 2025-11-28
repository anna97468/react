import Greeting from "./Greeting"
import Counter from "./counter"





function App(){

  return(
  <>
<h1 ClassName="changeColor">This is my first react component</h1>
<h2 ClassName="changeBg">React components</h2>


<h3 style={{color:'black',padding:'20px',fontSize:'40px'}}>single page architecture</h3>

<Greeting text="good afternoon"/>
<Greeting text="good morning"/>
<Greeting text="good night"/>
<Counter/>





  </>
  
  )
}

export default App