import { useParams } from "react-router-dom"

export default function Contact(){
    const countryName = useParams()
    console.log(countryName)
    console.log(countryName.contacts)
    return(
        <>
            <div className="hi">Hello from contact page.</div>
        </>
    )
}