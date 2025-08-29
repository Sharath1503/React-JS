import {useState} from 'react'

function OnchanggeEx()
{
    let [name,setName] = useState('')
    function displayname(e)
    {
        setName(e.target.value)
        console.log(name)
    }
    return(
        <>
        StudentName : <input type="text" onChange={(e)=>displayname(e)}/><br/>
        Name : {name}
        </>
    )
}
export default OnchanggeEx;
