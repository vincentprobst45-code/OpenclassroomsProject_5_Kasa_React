import { useParams } from "react-router-dom"

function LogementDetails(){

    const {id} = useParams()

    return (<div>
        <p>details</p>
        <p>{id}</p>
    </div>)
}
export default LogementDetails