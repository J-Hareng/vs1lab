// File origin: VS1LAB A2

/* eslint-disable no-unused-vars */

// This script is executed when the browser loads index.html.

// "console.log" writes to the browser's console. 
// The console window must be opened explicitly in the browser.
// Try to find this output in the browser...
console.log("The geoTagging script is going to start...");

// Here the API used for geolocations is selected
// The following declaration is a 'mockup' that always works and returns a fixed position.
var GEOLOCATION_API = {
    getCurrentPosition: function(onsuccess) {
        onsuccess({
            "coords": {
                "latitude": 49.013790,
                "longitude": 8.390071,
                "altitude": null,
                "accuracy": 39,
                "altitudeAccuracy": null,
                "heading": null,
                "speed": null
            },
            "timestamp": 1775140116396
        });
    }
};

// This is the real API.
// If there are problems with it, comment out the line.
GEOLOCATION_API = navigator.geolocation;

// The classes LocationHelper and MapManager are loaded from
// location-helper.js and map-manager.js (see index.ejs).

/**
 * Updates form fields and map with the given coordinates.
 * The geotags of the current search result are read from the
 * 'data-tags' attribute of the map element.
 * @param {string} latitude
 * @param {string} longitude
 */
function updatePage(latitude, longitude) {
    // Tagging form (visible fields)
    document.getElementById("Latitude_Input").value = latitude;
    document.getElementById("Longitude_Input").value = longitude;

    // Discovery form (hidden fields)
    document.getElementById("Discovery_Latitude_Input").value = latitude;
    document.getElementById("Discovery_Longitude_Input").value = longitude;

    // Read geotags of the current result list from the data-* attribute
    const mapElement = document.getElementById("map");
    let tags = [];
    try {
        tags = JSON.parse(mapElement.dataset.tags || "[]");
    } catch (e) {
        console.error("Could not parse data-tags:", e);
    }

    // Remove placeholder image and description
    document.getElementById("mapView")?.remove();
    document.querySelector("#map > span")?.remove();

    // Initialize the map and show markers for location and all tags
    const mapManager = new MapManager();
    mapManager.initMap(latitude, longitude);
    mapManager.updateMarkers(latitude, longitude, tags);
}

/**
 * A function to retrieve the current location and update the page.
 * It is called once the page has been fully loaded.
 * The geolocation API is only called if the form fields
 * do not contain coordinates yet.
 */
function updateLocation() {
    const latitude = document.getElementById("Latitude_Input").value;
    const longitude = document.getElementById("Longitude_Input").value;

    if (latitude !== "" && longitude !== "") {
        // Coordinates were already provided by the server
        updatePage(latitude, longitude);
    } else {
        // First visit: ask the geolocation API
        LocationHelper.findLocation((helper) => {
            updatePage(helper.latitude, helper.longitude);
        });
    }
}

// Wait for the page to fully load its DOM content, then call updateLocation
document.addEventListener("DOMContentLoaded", () => {
    updateLocation();
});
