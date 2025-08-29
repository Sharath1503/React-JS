

function Onclick()
{
    function display(num)
    {
        alert("This is onClick Event with num : "+ num)
    }

    return (
        <button onClick={()=>display(10)}>Click Here</button>
    )
}
export default Onclick;