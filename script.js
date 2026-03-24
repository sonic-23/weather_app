function getWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const apiKey = "97460438c6fb4ab2af8135247262403";
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                alert("City not found!");
                return;
            }

            document.getElementById("cityName").innerText =
                `${data.location.name}, ${data.location.country}`;

            document.getElementById("temperature").innerText =
                `Temperature: ${data.current.temp_c}°C`;

            document.getElementById("condition").innerText =
                data.current.condition.text;

            document.getElementById("icon").src =
                "https:" + data.current.condition.icon;
        })
        .catch(() => {
            alert("Something went wrong!");
        });
}