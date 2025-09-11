import { useState } from "react"

export function State() {
    const [count, setCount] = useState(0);

    const [showPassword, setShowPassword] = useState(false);

    const updateCounter = () => {
        setCount(count => count + 1);
        console.log("new count value", count);
    }

    return <div className="p-8">
        <h1>use State examples</h1>
        <div className="m-4 p-4 border">
            <h3 className="mb-4">counter example</h3>
            <p>{count}</p>
            <button id="counterBtn" onClick={updateCounter} > Increment </button>
        </div>

        <div className="m-4 p-4 border">
            <h3 className="mb-4">password example</h3>
            <input className="border" type={showPassword ? "text" : "password"}></input>
            <button onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide" : "Show"} Password</button>
        </div>

        <div className="m-4 p-4 border">
            <h3 className="mb-4">online/offline example</h3>
            <input className="border" type={showPassword ? "text" : "password"}></input>
            <button onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide" : "Show"} Password</button>
        </div>
    </div>
}