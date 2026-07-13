import React from "react";
import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";   

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city:"Delhi",
        feelslike:39.41,
        humidity:28,
        temp:38.37,
        tempMax:38.37,
        tempMin:38.37,
        weather:"broken clouds",
    })

    let updateInfo = (newInfo) =>{
        setWeatherInfo(newInfo);
    }

    return(
        <div style={{textAlign: "center"}}>
            <h1>Weather App</h1>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} /> 
            {/* weather as a prop to InfoBox component */}
        </div>
    )
}