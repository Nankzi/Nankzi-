"use client"

import React from "react";
import { useState } from "react";

export default function ZhangLeYi() {
    const [a, setA] = useState<Boolean>(true);

    return (
        <div>
            <div>{a ? (<div>ft</div>) 
            : (<div>zly</div>)}</div>
            <button onClick={() => {setA(!a)}}>切换</button>
        </div>   
    )
}