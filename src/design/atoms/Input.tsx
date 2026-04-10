import "tailwindcss"
import { useState } from "react";

type info = {

    type: string;
    placeholder: string;
    value: string
}

function Input({ type, placeholder} : info) {

    return(

        <input type={type} 
        placeholder={placeholder} 
        className="w-full mb-3 p-2 border-2 rounded"
        />

    )

}

export default Input;