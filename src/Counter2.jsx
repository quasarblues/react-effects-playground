import { useState, useEffect } from "react";

export default function Counter2() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");

    // There are 2 ways to use myEffect
    // Do it in one line

    useEffect(function myEffect() {
        console.log("Counting $$$");
    }, [count])

    // We can also call the function separately, then run myEffect.
    function cool() {
        console.log('Cool name buddy');
    }

    useEffect(() => {
        cool();
    }, [name])

    const add = () => {
        setCount(c => c + 1);
    }

    const handleChange = (e) => {
        setName(e.target.value);
    }

    return (
        <div>
            <h1>{count}</h1>
            <h2>Name: {name}</h2>
            <button onClick={add}>Add</button>
            <input type="text" value={name} onChange={handleChange} />
        </div>
    )
}