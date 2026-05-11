async function getData(e) {
    e.preventDefault();
    let loadingElement = document.getElementById("loading");
    let textBoxElement = document.getElementById("textBox");
    let city = textBoxElement.value.trim();
    if (city ==" ") {
        alert("Please enter a city name.");
        return;
    }
    loadingElement.style.display = "block";
    let api = `http://api.weatherapi.com/v1/forecast.json?key=2fa216fcdd634ddc93a93300261105&q=${city}&days=7&aqi=yes`;
 try {
        let res = await fetch(api);
        let data = await res.json();
        display(data);
    } catch (err) {
        alert("Please enter a valid city name.");
    }
    finally {
        loadingElement.style.display = "none";
        textBoxElement.value = "";
    }
}

function display(data) {

    let today = "";

    for(let i = 0; i < 24; i++) {

        let hour = data.forecast.forecastday[0].hour[i];

        today += `
            <div class="box">
                <p>${hour.time.split(" ")[1]}</p>

                <img src="https:${hour.condition.icon}">

                <p>${hour.temp_c}°C</p>
            </div>
        `;
    }


    let days = "";

    for(let i = 0; i < 7; i++) {

        let d = data.forecast.forecastday[i];

        days += `
            <div class="day-box">

                <p>${d.date}</p>

                <img src="https:${d.day.condition.icon}">

                <p>${d.day.condition.text}</p>

                <p>${d.day.maxtemp_c}°C</p>

                <p>${d.day.mintemp_c}°C</p>

            </div>
        `;
    }


    let htmlCode = `

        <div class="row mt-4">

            <div class="col-md-8">

                <div class="bg-secondary p-4 rounded">

                    <h1>${data.location.name}</h1>

                    <p>${data.current.condition.text}</p>

                    <h1>
                        ${data.current.temp_c}<sup>o</sup>C
                    </h1>

                    <img src="https:${data.current.condition.icon}">

                </div>

                <div class="bg-secondary p-3 rounded mt-4">

                    <h3>TODAY'S FORECAST</h3>

                    <div class="forecast">
                        ${today}
                    </div>

                </div>

            </div>
            <div class="col-md-4">

                <div class="bg-secondary p-3 rounded">

                    <h3>7-DAY FORECAST</h3>

                    ${days}

                </div>

            </div>

        </div>
    `;

    document.getElementById("ref").innerHTML = htmlCode;
}