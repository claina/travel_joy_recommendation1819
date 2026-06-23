function searchRecommendation() {

    const keyword = document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    fetch("travel_recommendation_api.json")
        .then(response => response.json())
        .then(data => {

            let results = "";

            if (keyword === "beach" || keyword === "beaches") {

                data.beaches.forEach(beach => {

                    results += `
                    <div class="card">
                        <h2>${beach.name}</h2>
                        <img src="${beach.imageUrl}" alt="${beach.name}" width="300">
                        <p>${beach.description}</p>
                    </div>`;
                });

            } else if (keyword === "temple" || keyword === "temples") {

                data.temples.forEach(temple => {

                    results += `
                    <div class="card">
                        <h2>${temple.name}</h2>
                        <img src="${temple.imageUrl}" alt="${temple.name}" width="300">
                        <p>${temple.description}</p>
                    </div>`;
                });

            } else {

                data.countries.forEach(country => {

                    if (country.name.toLowerCase() === keyword) {

                        country.cities.forEach(city => {

                            results += `
                            <div class="card">
                                <h2>${city.name}</h2>
                                <img src="${city.imageUrl}" alt="${city.name}" width="300">
                                <p>${city.description}</p>
                            </div>`;
                        });

                    }

                });

            }

            document.getElementById("results").innerHTML =
                results || "<h3>No recommendations found.</h3>";

        })

        .catch(error => {
            console.error(error);
            document.getElementById("results").innerHTML =
                "<h3>Error loading recommendations.</h3>";
        });
}

function resetResults() {

    document.getElementById("searchInput").value = "";
    document.getElementById("results").innerHTML = "";

}