import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

function Country() {
// STATE REQUIRED FOR READING API INFO

const [country, setCountry] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

const countryName = "russia";

// UPDATE OUR STATE USING USE EFFECT HOOK
useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${countryName}`)
    .then(res => {
        if(!res.ok) {
            throw new Error("Failed to fetch country data");
            
        }else{
            // console.log(res.json());
            return res.json();


        }
}).then(data => {
    // LOADING API INTO COU NTRY STATE
    console.log(data)
    setCountry(data[0]);
    setLoading(false);
}).catch(error => {
    setError(error.message);
    setLoading(false);
})
}, [countryName]);

if(loading){
    return <p>This Country is Data Loading ...</p>;
}
if(error){
    return <p> Error: {error}</p>;
}

return(
    <div className='container'>
        <h2>{ country.name.common }</h2>
        <img className='flag' src={country.flags.png}/>
        <p><strong>Population: </strong> {country.population}</p>
        <p><strong>Region: </strong> {country.region}</p>
        
    </div>
);

}


export default Country