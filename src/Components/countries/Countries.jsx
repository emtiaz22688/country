import React, { useEffect, useState } from 'react';
import Country from '../Country/Country';

const Countries = () => {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/independent?status=true')
      .then(res => res.json())
      .then(data => setCountries(data))
      .catch(err => console.error("Error loading countries:", err));
  }, []);

  return (
    <div>
      <h2>Countries: {countries.length}</h2>
     <div className='countris'>
       {countries.map(country => (
        <Country
          key={country.cca3}
          country={country} // পুরো country object পাঠাও
        />
      ))}
     </div>
    </div>
  );
};

export default Countries;
