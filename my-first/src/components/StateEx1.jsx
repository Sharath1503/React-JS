import { useState } from "react";

function StateEx1()
{
    const [count, setCount] = useState(100)
    return(
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count-10) }>Decrement</button>
        </div>
    )
}
export default  StateEx1;
