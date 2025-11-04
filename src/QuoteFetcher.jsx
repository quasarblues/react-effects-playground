import { useEffect, useState } from "react";

const RANDOM_QUOTE_URL = "https://thequoteshub.com/api/random-quote";

export default function QuoteFetcher() {
    const [quote, setQuote] = useState(' ');

    // useEffect(() => {
    //     async function getInitialQuote() {
    //         const response = await fetch(RANDOM_QUOTE_URL);
    //         const jsonResponse = await response.json();
    //         const randomQuote = jsonResponse.text;
    //         setQuote(randomQuote);
    //     }
    //     getInitialQuote();
    // }, []);


    useEffect(() => {
        fetchQuote();
    }, [])

    async function fetchQuote() {
        const response = await fetch(RANDOM_QUOTE_URL);
        const jsonResponse = await response.json();
        const randomQuote = jsonResponse.text;
        setQuote(randomQuote);
    }

    // fetchQuote is defined separetely because we run it on mount and when btn is clicked.

    return (
        <div>
            <h2>{quote}</h2>
            <button onClick={fetchQuote}>Get Quote</button>
        </div>
    )
}