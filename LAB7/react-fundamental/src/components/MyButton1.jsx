import { useState } from "react";

const MyButton1 = () => {
    const [counter, setCounter] = useState(0);

    const handleClick = () => {
        setCounter(counter - 1);
    };

    return (
        <>
            <button onClick={handleClick}>Click me {counter}</button>
        </>
    );
};

export default MyButton1;

