import { useState, useEffect } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");

    useEffect(function myEffect() {
        console.log('this is an effect')
    }, [count])

    // if we pass in the 2nd argument, useEffect only runs the function when count is updated.

    // if we pass in an empty array [], the function only runs on mount.

    const increment = () => {
        setCount(c => c + 1);
    }

    const handleChange = (e) => {
        setName(e.target.value);
    }

    return (
        <div>
            <h2>The count is {count}</h2>
            <button onClick={increment}>Count Up</button>
            <form>
                <label htmlFor="name">Name: </label>
                <input type="text" name="name" id="name" placeholder="name" onChange={handleChange} />
            </form>
        </div>
    )
}