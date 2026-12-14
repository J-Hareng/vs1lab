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

/**
  * A class to help using the HTML5 Geolocation API.
  */
/**
 * A class to help using the Leaflet map service.
 */


/**
 * A function to retrieve the current location and update the page.
 * It is called once the page has been fully loaded.
 */
function updateLocation() {
    const latitude = document.getElementById("Latitude_Input").value;
    const longitude = document.getElementById("Longitude_Input").value;

    if (latitude !== "" && longitude !== "") {
        fillCoordinateFields(latitude, longitude);
        showMap(latitude, longitude);
    } else {
        LocationHelper.findLocation((helper) => {
            fillCoordinateFields(helper.latitude, helper.longitude);
            showMap(helper.latitude, helper.longitude);
        });
    }
}

function fillCoordinateFields(latitude, longitude) {
    document.getElementById("Latitude_Input").value = latitude;
    document.getElementById("Longitude_Input").value = longitude;
    document.getElementById("Discovery_Latitude_Input").value = latitude;
    document.getElementById("Discovery_Longitude_Input").value = longitude;
}

function readTagsFromMap() {
    const mapElement = document.getElementById("map");
    try {
        return JSON.parse(mapElement.dataset.tags || "[]");
    } catch (e) {
        console.error("data-tags could not be parsed", e);
        return [];
    }
}


function showMap(latitude, longitude) {
    const tags = JSON.parse(document.getElementById("map").dataset.tags || "[]");

    const mapManager = new MapManager();
    mapManager.initMap(latitude, longitude);
    mapManager.updateMarkers(latitude, longitude, tags);

    document.getElementById("mapView")?.remove();
    document.querySelector("#map > span")?.remove();

}



// Wait for the page to fully load its DOM content, then call updateLocation
document.addEventListener("DOMContentLoaded", () => {
    updateLocation();
});
