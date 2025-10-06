import { useEffect, useState } from "react"

export default function UseEffect() {

    const [time, setTime] = useState(3)

    useEffect(() => {
        // any operations we need to do
        if (time === 0) { return }
        const timer = setInterval(() => setTime(time - 1), 1000);

        return () => clearInterval(timer)
    }, [time])

    return <div className="p-8">
        <h1>Use Effect Examples</h1>
        <br />
        {Math.floor(time / 60)}mins {time % 60}seconds
    </div>
}