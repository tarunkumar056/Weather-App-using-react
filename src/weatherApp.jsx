import { useState } from "react"
import SearchBox from "./SearchBox"
import InfoBox from "./infoBox"

export default function WeatherApp(){
    const [weatherInfo, setweatherInfo] = useState(
        {
        city : "Ballari",
         feelsLike : 24.84,
         temp : 25.05,
         tempMin : 25.05,
         tempMax : 25.05,
         humidity : 47,
         weather :"clear sky",
      
    });
    let updateInfo = (newInfo) =>{
        setweatherInfo(newInfo);
    }
    return(
        <div>
            <h1 style={{textAlign : "center"}}>Weather App</h1>
            <SearchBox updateInfo = {updateInfo}/>
            <InfoBox info = {weatherInfo}/>
        </div>
    )
}