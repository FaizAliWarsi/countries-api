import React, { useEffect, useState } from 'react'
import icountriesData from '../countriesData'
import CountryCard from './CountryCard'
import CountriesListShimmer from './CountriesListShimmer'

export default function CountriesList({ query }) {
  const [ countriesData, setCountriesData ] = useState([])

  useEffect(() => {
    // fetch('/countriesData.json')
    //   .then((res) => res.json())
    //   .then((data) => {
    //     console.log(data)
    //     setCountriesData(data)
    //   })

    setCountriesData(icountriesData)

  }, [])

  // console.log(countriesData)

  return countriesData.length === 0 ? (
    <CountriesListShimmer />
  ) : (
    <div className="countries-container">
      {
        countriesData?.filter((country) =>
          country.name.common.toLowerCase().includes(query) || country.region.toLowerCase().includes(query)
        ).map((country) => {
          return (
            <CountryCard
              key={country.name.common}
              name={country.name.common}
              flag={country.flags.svg}
              population={country.population}
              region={country.region}
              capital={country.capital?.[0]}
            />
          )
        })
      }
    </div>
  )
}
