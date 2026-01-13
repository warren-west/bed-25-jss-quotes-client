const BASE_API_URL = "http://localhost:8080"
let quotes = null
let quote = null
let selectedQuote = null

// DOM
const inputQuoteText = document.getElementById("input-quote-text")
const inputQuoteId = document.getElementById("input-quote-id")

const displaySingleQuote = document.getElementById("display-single-quote")
const displayListQuotes = document.getElementById("display-list-quotes")

const btnGetAllQuotes = document.getElementById("btn-get-all-quotes")
const btnGetQuote = document.getElementById("btn-get-quote")
const btnAddQuote = document.getElementById("btn-add-quote")
const btnDeleteQuote = document.getElementById("btn-delete-quote")

// EVENTS
btnGetAllQuotes.addEventListener("click", handleGetAllQuotes)
btnGetQuote.addEventListener("click", handleGetQuoteClick)
btnAddQuote.addEventListener("click", handleAddQuoteClick)
btnDeleteQuote.addEventListener("click", handleDeleteQuoteClick)

// HANDLERS
function handleGetAllQuotes() {
    getAllQuotes()
}

function handleGetQuoteClick() {
    getQuoteByID(inputQuoteId.value)
}

function handleAddQuoteClick() {
    const quoteText = inputQuoteText.value
    // validate
    if (!quoteText) {
        console.log("Invalid quote text.")
        return
    }

    addQuote(quoteText)
}

function handleSelectQuote() {
    selectedQuote = event.target.value
    console.log(id)
    renderSelectedQuoteUnhighlight()
    event.target.className = "list-group-item bg-dark text-light"
}

function renderSelectedQuoteUnhighlight() {
    const quoteItems = document.querySelectorAll('[id^="quote-"]')
    for (qi of quoteItems)
        qi.className = "list-group-item"
}

function handleDeleteQuoteClick() {
    // TODO: Create an API DELETE function
    // TODO: Call an API DELETE function
}

// FUNCTIONS
function renderSingleQuote(error = "") {
    if (!error)
        displaySingleQuote.innerHTML = quote
    else
        displaySingleQuote.innerHTML = error

}

function renderQuotes() {
    displayListQuotes.innerHTML = ''
    let count = 0
    for (let q of quotes.split("\n")) {
        console.log(count, q)
        const newLi = document.createElement("li")
        newLi.className = "list-group-item"
        newLi.id = `quote-${count}`
        newLi.value = count++
        newLi.innerText = q
        newLi.addEventListener("click", handleSelectQuote)
        displayListQuotes.appendChild(newLi)
    }
}

// API FUNCTIONS

function getAllQuotes() {
    console.log("FETCHING ALL QUOTES")
    fetch(BASE_API_URL + "/all")
        .then((resp) => {
            return resp.text()
        })
        .then((txt) => {
            console.log(txt)
            quotes = txt
            renderQuotes()
        })
        .catch((err) => {
            console.log(err.message)
        })
}

function getQuoteByID(id) {
    console.log("FETCHING QUOTE BY ID")
    fetch(BASE_API_URL + "/" + id)
        .then((resp) => {
            if (resp.ok)
                return resp.text()
            else if (resp.status == 404) {
                return "<i>404: quote not found 👻</i>"
            }
        })
        .then((txt) => {
            console.log(txt)
            quote = txt
            renderSingleQuote()
        })
        .catch((err) => {
            console.log(err.message)
        })
}

function addQuote(quoteText) {
    console.log("ADDING NEW QUOTE")
    fetch(BASE_API_URL, {
        method: "POST",
        body: quoteText
    })
        .then(resp => {
            console.log(resp)
            return resp.text()
        })
        .then(json => {
            console.log(json)
        })
        .catch(err => {
            console.log(err.message)
        })
}