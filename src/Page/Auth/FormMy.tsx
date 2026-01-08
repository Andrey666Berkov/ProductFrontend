import { useState } from "react";

type AuthLogin = {
    title: string;
    onSubmit: () => void

}

const FormMy = ({ title, onSubmit }: AuthLogin) => {


    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")


    return (
        <div className=" flex flex-col gap-3 items-center justify-between w-full h-full ">
            <h1>{title}</h1>
            <div className="flex flex-col items-center" >
                <p>Email:
                    <input className=" bg-amber-300 rounded-xl mx-1 shadow-2xl border-2 px-2"
                        type='text'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)} />
                </p>
                <p>Password:
                    <input className=" bg-amber-300 rounded-xl mx-1 shadow-2xl border-2 px-2"
                        type='password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)} />
                </p>
                <button className=" rounded-xl bg-blue-400 shadow-3xl py-1 px-2 my-2 "
                    onClick={() => onSubmit(email, password)}>{title}</button>
            </div>
        </div>
    );

}

export default FormMy;