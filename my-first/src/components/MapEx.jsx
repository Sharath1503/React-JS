import { arr } from "./MapEx1"

export function MapEx()
{
    return (
        <div>
            {
                arr.map((id)=>
                <h2>Student ID : {id}</h2>
            )}
            
        </div>
    )
}