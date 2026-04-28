import './App.css';
import { useState , useEffect } from 'react'
import axios from 'axios';

function App() {
  const [city, setcity] = useState("Delhi")
  const [data, setdata] = useState()
  const [change, setchange] = useState()

  const apikey = "7067dfb84f7749bea2c123253221906"
  
  const handlechange = (e) => {
    setchange(e.target.value)
  }
  const handleapi = () => {
    const api = `https://api.weatherapi.com/v1/current.json?key=${apikey}&q=${city}`
    axios.get(api).then((res) => {
      setdata(res.data)
    }).catch((err) => {
      console.log(err)
    })
  }
  const handleclick = (e) => {
    e.preventDefault()
    setcity(change)
  }

  useEffect(() => {
    handleapi()
  })
  
  return (
    <>
      <form className="ins my-2">
        <input type="search" placeholder='CityName...' className='rounded' onChange={handlechange} value={change}/>
        <button type='submit' className= "mx-2 btn btn-sm btn-info text-light" onClick={handleclick} >Search</button>
      </form>
      <div className="container weather">
        <div className="shadow inside">
          <img src={data?.current?.condition?.icon} alt={data?.current?.condition?.text} />
          <h1>{data?.location?.name}, {data?.location?.country}</h1>
          <p>{data?.location?.localtime}</p>
          <h2 className='shadow rounded mx-2 bg-dark text-light text-center'>{data?.current?.temp_c}°C</h2>
          <p> Humidity: {data?.current?.humidity}%</p>
          <p> Wind-Speed: {data?.current?.wind_kph}kph</p>
          <p> Preasure: {data?.current?.pressure_mb}mbar</p>
        </div>
      </div>
    </>
  );
}

export default App;
