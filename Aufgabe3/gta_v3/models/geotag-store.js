// File origin: VS1LAB A3

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * A class for in-memory-storage of geotags
 * 
 * Use an array to store a multiset of geotags.
 * - The array must not be accessible from outside the store.
 * 
 * Provide a method 'addGeoTag' to add a geotag to the store.
 * 
 * Provide a method 'removeGeoTag' to delete geo-tags from the store by name.
 * 
 * Provide a method 'getNearbyGeoTags' that returns all geotags in the proximity of a location.
 * - The location is given as a parameter.
 * - The proximity is computed by means of a radius around the location.
 * 
 * Provide a method 'searchNearbyGeoTags' that returns all geotags in the proximity of a location that match a keyword.
 * - The proximity constrained is the same as for 'getNearbyGeoTags'.
 * - Keyword matching should include partial matches from name or hashtag fields. 
 */
class InMemoryGeoTagStore {

    // Private array, not accessible from outside the store.
    #geotags = [];

    // Default search radius in kilometers.
    static DEFAULT_RADIUS_KM = 1;

    /**
     * Adds a geotag to the store.
     * @param {GeoTag} geotag
     */
    addGeoTag(geotag) {
        this.#geotags.push(geotag);
    }

    /**
     * Removes all geotags with the given name.
     * @param {string} name
     */
    removeGeoTag(name) {
        this.#geotags = this.#geotags.filter((tag) => tag.name !== name);
    }

    /**
     * Returns all geotags within the radius around the location.
     * @param {number} latitude
     * @param {number} longitude
     * @param {number} radius radius in kilometers
     * @returns {GeoTag[]}
     */
    getNearbyGeoTags(latitude, longitude, radius = InMemoryGeoTagStore.DEFAULT_RADIUS_KM) {
        const lat = parseFloat(latitude);
        const lon = parseFloat(longitude);
        if (isNaN(lat) || isNaN(lon)) {
            return [...this.#geotags];
        }
        return this.#geotags.filter((tag) =>
            InMemoryGeoTagStore.#distance(lat, lon, tag.latitude, tag.longitude) <= radius);
    }

    /**
     * Returns all geotags within the radius around the location
     * whose name or hashtag contains the keyword (case-insensitive).
     * @param {number} latitude
     * @param {number} longitude
     * @param {string} keyword
     * @param {number} radius radius in kilometers
     * @returns {GeoTag[]}
     */
    searchNearbyGeoTags(latitude, longitude, keyword, radius = InMemoryGeoTagStore.DEFAULT_RADIUS_KM) {
        const term = (keyword || '').trim().toLowerCase();
        const nearby = this.getNearbyGeoTags(latitude, longitude, radius);
        if (term === '') {
            return nearby;
        }
        return nearby.filter((tag) =>
            tag.name.toLowerCase().includes(term) ||
            (tag.hashtag || '').toLowerCase().includes(term));
    }

    /**
     * Distance between two coordinates in kilometers (Haversine formula).
     */
    static #distance(lat1, lon1, lat2, lon2) {
        const toRad = (deg) => deg * Math.PI / 180;
        const earthRadiusKm = 6371;
        const dLat = toRad(lat2 - lat1);
        const dLon = toRad(lon2 - lon1);
        const a = Math.sin(dLat / 2) ** 2 +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
        return 2 * earthRadiusKm * Math.asin(Math.sqrt(a));
    }
}

module.exports = InMemoryGeoTagStore
