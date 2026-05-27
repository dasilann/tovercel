
import { useState } from 'react'

function Onoff({ connected }: { connected: boolean }) {
  const [myconnected, changeconnected] = useState(connected)
  return (
    <>
      <button 
         style={{ color: myconnected ? 'green' : 'red' }}
            onClick={() =>   changeconnected(!myconnected)}>
             {myconnected ? 'true': 'false'}
      </button>
    </>
  )
}

export default Onoff
