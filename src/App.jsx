import React from 'react'
import './App.css'
import { useState } from 'react'

function App() {

  const quotes = [
    "The best way to predict the future is to invent it.",
    "Life is 10% what happens to us and 90% how we react to it.",
    "The only way to do great work is to love what you do.",
    "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    "Believe you can and you're halfway there."
  ]
  const [quote, setQuote] = useState(quotes[0]);

  const generateQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  }

  return (
    <>
      <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-purple-500 to-indigo-500 text-white ">

        <h1 className='text-3xl font-bold mb-6'>Random Quotes Generator</h1>

        <div className='bg-white text-gray-800 rounded-2xl p-6 text-center shadow-lg max-w-md'>
          <p className='text-xl italic mb-4'>"{quote}"</p>

          <button
            onClick={generateQuote}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-2 rounded-lg transition duration-200"
          >
            New Quote
          </button>
        </div>
      </div>
    </>
  )
}

export default App
