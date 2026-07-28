import { useRouteError } from "react-router-dom"

export default function Error() {
    const error = useRouteError()
    console.log(error)
    return (
        <h3>
            Something went wrong. Error {error.status}
        </h3>
    )
}