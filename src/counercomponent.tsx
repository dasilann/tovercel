import { useState } from 'react'

function Mycounter({ n }: { n: number }){
    const [mycount, changecount] = useState(0)
    return(
        <> 

            <button onClick={()=>changecount(mycount+n)}>change by {n} current val: {mycount}
            </button>
        </>
    )
}
export default Mycounter
