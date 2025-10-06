import { Outlet } from "react-router";



export default function Marketing() {
    return (<div className="p-8">
        <h1 className="text-center"> Marketing</h1>
        <Outlet />
    </div>)
        ;
}
