const APIURL = "https://dummyjson.com/quotes/random";

let quotepara = document.querySelector("#quotepara");
let author = document.querySelector("#quoteauthor");

let btn = document.querySelector("#GenerateQuote")


btn.addEventListener("click", GenerateQuote);

async function GenerateQuote ()
{
    const response = await fetch(APIURL);
    const data = await response.json();

    quotepara.innerHTML = data.quote;
    author.innerHTML = data.author;
}