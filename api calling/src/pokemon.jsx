import React, { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
export default function Pokemon() {
    const [pokemon, setPokemon] = useState(["Pikachu", "Bulbasaur", "Charmander", "Squirtle"])
    const[currentpageurl,setCurrentpageurl]=useState("https://pokeapi.co/api/v2/pokemon")
    const[nextpageurl,setNextpageurl]=useState()    
    const[prevpageurl,setPrevpageurl]=useState()
    const[loading,setLoading]=useState(true)
    useEffect(() => {
      setLoading(true)
axios.get(currentpageurl) .then(res=>{
  setLoading(false)
    setNextpageurl(res.data.next)
    setPrevpageurl(res.data.previous)
  setPokemon  (res.data.results.map(p=>p.name))
})},[currentpageurl])
if (loading) return "Loading..."
function gotoNextPage(){
  setCurrentpageurl(nextpageurl)
}
function gotoPrevPage(){
  setCurrentpageurl(prevpageurl)
}
  return (
    <div>
      <h1>Pokemon List</h1>
      {pokemon.map((p, index) => (
        <p key={index}>{p}</p>
      ))}
      <button onClick={gotoPrevPage} disabled={!prevpageurl}>
        Previous
      </button>
      <button onClick={gotoNextPage} disabled={!nextpageurl}>
        Next
      </button>
    </div>
  )
}

 