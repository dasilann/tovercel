
import { useState } from 'react'



function Myecho({ inptxt }: { inptxt: string }) {
  const [curtxt, changetxt] = useState(inptxt)

  return (
    <>
      <div>
        <input
          type="text"
          value={curtxt}
          onChange={(e) => changetxt(e.target.value)}
        />
        <p>echo: {curtxt}</p>
      </div>
    </>
  )
}






export default Myecho
