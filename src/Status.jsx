import React, { useEffect, useState } from 'react'

export const Status = () => {


    const [status, setStatus] = useState(navigator.onLine)


    useEffect(() => {
        const online = () => setStatus(true)
        const offline = () => setStatus(false)

        window.addEventListener("online", online)
        window.addEventListener("offline", offline)

    }, [])
    return (
        <div>
            <h2>Status : {status ? "Online" : "Offline"}</h2>
        </div>
    )
}
