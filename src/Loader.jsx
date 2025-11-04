import { useEffect, useState } from "react";

const RANDOM_QUOTE_URL = "https://thequoteshub.com/api/random-quote";

export default function Loader() {
    const [quote, setQuote] = useState(' ');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchQuote() {
            const response = await fetch(RANDOM_QUOTE_URL);
            const jsonResponse = await response.json();
            const randomQuote = jsonResponse.text;
            setQuote(randomQuote);
            setIsLoading(!isLoading);
        }
        fetchQuote();
    }, [])



    return (
        <div>
            {isLoading && <p>Loading...</p>}
            <h2>{quote}</h2>
        </div>
    )
}