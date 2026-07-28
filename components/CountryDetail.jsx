import React, { useEffect, useState } from 'react'
import countriesData from '../countriesData'


import './CountryDetail.css'
import { Link, useParams } from 'react-router-dom'
import CountryDetailShimmer from './CountryDetailShimmer'
import { useTheme } from '../hooks/useTheme'

export default function CountryDetail() {
  // const [isDark] = useContext(ThemeContext)
  const [isDark] = useTheme()
  const [countryData, setCountryData] = useState(null)

  // const countryName = new URLSearchParams(location.search).get('name')

  // useEffect(() => {

  // fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
  //   .then((res) => res.json())
  //   .then(([data]) => {
  //     console.log(data)
  //     setCountryData({
  //       name: data.name.common,
  //       nativeName: Object.values(data.name.nativeName)[0].common,
  //       population: data.population,
  //       region: data.region,
  //       subregion: data.subregion,
  //       capital: data.capital,
  //       flag: data.flags.svg,
  //       tld: data.tld,
  //       languages: Object.values(data.languages).join(', '),
  //       currencies: Object.values(data.currencies)
  //         .map((currency) => currency.name)
  //         .join(', '),

  //     })
  //   })
  // }, [])

  // const countryName = new URLSearchParams(location.search).get('name')

  const countryName = useParams();
  // console.log(countryName.country)

  useEffect(() => {
    const data = countriesData.find((country) =>
      country.name.common === countryName.country
    )

    if (data === undefined) {
      setCountryData(undefined)



    } else {
      setCountryData({
        name: data.name.common || data.name,
        nativeName: Object.values(data.name.nativeName || {})[0]?.common,
        population: data.population,
        region: data.region,
        subregion: data.subregion,
        capital: data.capital,
        flag: data.flags.svg,
        tld: data.tld,
        languages: Object.values(data.languages || {}).join(', '),
        currencies: Object.values(data.currencies || {})
          .map((currency) => currency.name)
          .join(', '),
        borderCountries: data.borders?.map((borderCode) =>
          countriesData.find((country) => country.cca3 === borderCode)
        )
        // borders: data.borders
        // borders: ['India']
        // borders: data.borders ? Object.values(data.borders).join(', ') : '',

      })
    }
    // console.log(data)

  }, [countryName])
  return countryData === undefined ? 'Country not found' : (
    countryData === null ? <CountryDetailShimmer /> : (
      <main className={`${isDark? 'dark': ''}`}>
        <div className="country-details-container">
          <span className="back-button" onClick={() => history.back()}>
            <i className="fa-solid fa-arrow-left"></i>&nbsp; Back
          </span>
          <div className="country-details">
            <img src={countryData.flag} alt={`${countryData.name} flag`} />
            <div className="details-text-container">
              <h1>{countryData.name}</h1>
              <div className="details-text">
                <p>
                  <b>Native Name: {countryData.nativeName || countryData.name}</b>
                  <span className="native-name"></span>
                </p>
                <p>
                  <b>
                    Population: {countryData.population.toLocaleString('en-IN')}
                  </b>
                  <span className="population"></span>
                </p>
                <p>
                  <b>Region: {countryData.region}</b>
                  <span className="region"></span>
                </p>
                <p>
                  <b>Sub Region: {countryData.subregion}</b>
                  <span className="sub-region"></span>
                </p>
                <p>
                  <b>Capital: {countryData.capital?.join(', ')}</b>
                  <span className="capital"></span>
                </p>
                <p>
                  <b>Top Level Domain: {countryData.tld}</b>
                  <span className="top-level-domain"></span>
                </p>
                <p>
                  <b>Currencies: {countryData.currencies}</b>
                  <span className="currencies"></span>
                </p>
                <p>
                  <b>Languages: {countryData.languages}</b>
                  <span className="languages"></span>
                </p>
              </div>
              {
                countryData.borderCountries ? (
                  <div className="border-countries">
                    <b>Border Countries:</b>&nbsp;
                    {
                      countryData.borderCountries.map((country) =>
                        <Link key={country.cca3} to={`/${country.name.common}`}>
                          {country.name.common}
                        </Link>
                      )
                    }

                  </div>
                ) : ""
              }



            </div>
          </div>
        </div>
      </main>
    )
  )
}
