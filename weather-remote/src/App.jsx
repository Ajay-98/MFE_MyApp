import WeatherWidget from "./WeatherWidget";

function App(){

    return (
    <div>
    <h1> Weather Remote (Standalone Test) </h1>
    <WeatherWidget city="Chennai" lat={12.99} lon={80.18} />
    </div>
    );
}

export default App;