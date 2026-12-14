// File origin: VS1LAB A3

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/** * 
 * A class representing geotags.
 * GeoTag objects should contain at least all fields of the tagging form.
 */
class GeoTag {
    name;
    latitude;
    longitude;
    hashtag;

    /**
     * @param {string} name name of the location
     * @param {number|string} latitude latitude in degrees
     * @param {number|string} longitude longitude in degrees
     * @param {string} hashtag optional hashtag (e.g. '#campus')
     */
    constructor(name, latitude, longitude, hashtag = '') {
        this.name = name;
        this.latitude = parseFloat(latitude);
        this.longitude = parseFloat(longitude);
        this.hashtag = hashtag;
    }
}

module.exports = GeoTag;
