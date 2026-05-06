
    fetch('https://api.open-meteo.com/v1/forecast?latitude=38.08&longitude=46.29&current_weather=true')
        .then(response => response.json())
        .then(data => {
            const temp = data.current_weather.temperature;
             const windKmh = data.current_weather.windspeed;
        const windMs = (windKmh / 3.6).toFixed(1);
            
            document.getElementById('weather').innerHTML = `
                <p>Temperatur: ${temp}°C</p>
                <p>Vindhastighet: ${windMs} m/s</p>
            `;
        });


        