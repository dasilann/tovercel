import Mycounter from "./counercomponent"
import Onoff from "./onOff"
import Myecho from "./MyEcho"

function App() {

  return (
    <>       
<p> __________ 1 counter ___________</p>              
    <Mycounter n={3}></Mycounter>
    <Mycounter n={-5}></Mycounter>
    <br> </br>

    <p>____________  2 Echo ________________</p>

    <Myecho inptxt="init txt"></Myecho>
    <br></br>

    <p>____________  3 Tuggle ________________</p>


    <Onoff connected={false}></Onoff>
    </>
  )
}

export default App
