import { useEffect, useState } from "react"

function WeatherWidget({city = 'Chennai', lat = 12.99, lon = 80.18}){
   
    const [weather, setWeather] = new useState(null);
    const [loading, setLoading] = new useState(true);
    const [error, setError]  = new useState('');

    useEffect(
        () => {
            setLoading(true);
            setError(null);

            fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`)
            .then(
                (res) => {
                    if (!res.ok) throw new Error(' No Response from the URL');
                    return res.json();
                }
            )
            .then(
                (data) => {
                    setWeather(data.current_weather);
                    setLoading(false);
                }
            )
            .catch(
                (err) => {
                    setError(err.message);
                    setLoading(false);
                }
            )
        },
        [lat,lon]
    );

    if (loading) return (
        <p className="card"> Loading for weather for {city}....</p>
    );
    if (error) return(
        <p className="card"> {error} </p>
    )
    if (!weather) return (
        <p className="card"> No weather data available for {city}.</p>
    )

    return (
    <div className="card">
        <h3>{city}</h3>
        <p>Temperature : {weather.temperature}</p>
        <p>WindSpeed : {weather.windspeed}</p>
    </div>
    );

    
}

export default WeatherWidget;