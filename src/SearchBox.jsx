import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';

export default function SearchBox({updateInfo}){
     let [city, setCity] = useState("");
     let[error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "5870f27c08b283fb4b341a98e5628701";

    

    let getWeatherInfo = async () =>{
        try{
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)

if (!response.ok) {
    throw new Error("City not found");
}
        let jsonResponse = await response.json();
        let res = {
            city : jsonResponse.name,
            temp : jsonResponse.main.temp,
            tempMin : jsonResponse.main.temp_min,
            tempMax : jsonResponse.main.temp_max,
            humidity : jsonResponse.main.humidity,
            feelsLike : jsonResponse.main.feels_like,
            weather : jsonResponse.weather[0].description,
        };
        console.log(res);
        return res;
      }catch(err){
         throw err;
      }
    };

    let handleChange = (event) =>{
        setCity(event.target.value);
    }
    let handleSubmit = async (event) => {
        try{
        event.preventDefault();
        setError(false);
        console.log(city);
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
         setCity("");
        }catch(err){
            setError(true);
        }
    }
    return(
        <div className='SearchBox'> 
            <form  onSubmit={handleSubmit}>
             <TextField  id="city" label="City name" variant="outlined" required onChange={handleChange} value={city}/>
             <br/>   <br/>   
       <Button variant="contained" type= "submit" >
        Search
      </Button>
      {error && <p style ={{color : "red", fontWeight : "bold"}} >No such place in our API</p>}
      </form>
        </div>
    )
}