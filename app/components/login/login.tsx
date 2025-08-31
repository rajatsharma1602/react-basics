import { useNavigate } from "react-router"

export function Login() {
    const navigate = useNavigate();
    return <>
        <h1>Login page</h1>
        <button className="border p-4 shadow-sm" onClick={() => navigate("/home")}>Log in</button>
    </>
}