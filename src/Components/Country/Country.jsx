import React from 'react';

const Country = ({ country }) => {
  if (!country) return null;

  const { name, population, flags } = country;

  return (
    <div style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
      <h3>Name: {name?.common}</h3>
      <p>Population: {population}</p>
      <img src={flags?.png} alt={name?.common} width="100" />
    </div>
  );
};

export default Country;
