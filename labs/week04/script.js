
// GEOG 678 - WebGIS Lab 4
// Geographic Bounding Box Calculator
// Author: Corey Cofer


function Run()
{
    // Access the geographic data from data.js.
    var coordinates = theJSON.data;

    // Calculate minimum and maximum coordinates.
    var extents = FindExtents(coordinates);


    // TASK 5: Call the four corner functions.
    var topLeftPoint = findTopLeft(extents);
    var topRightPoint = findTopRight(extents);
    var bottomLeftPoint = findBottomLeft(extents);
    var bottomRightPoint = findBottomRight(extents);


    // TASK 6: Create the bounding box output object.
    var boundingBox =
    {
        topLeft: topLeftPoint,
        topRight: topRightPoint,
        bottomLeft: bottomLeftPoint,
        bottomRight: bottomRightPoint
    };


    // TASK 7: Print the email address and results.
    console.log("Bounding box computed for corey.cofer@tamu.edu:");
    console.log(boundingBox);
}


// TASK 4: Calculate geographic minimums and maximums.

function FindExtents(coordinates)
{
    // Use the first point as the starting value.
    var minLat = coordinates[0].lat;
    var maxLat = coordinates[0].lat;
    var minLon = coordinates[0].lon;
    var maxLon = coordinates[0].lon;

    // Loop through every geographic point.
    coordinates.forEach(element =>
    {
        // Find minimum latitude.
        if (element.lat < minLat)
        {
            minLat = element.lat;
        }

        // Find maximum latitude.
        if (element.lat > maxLat)
        {
            maxLat = element.lat;
        }

        // Find minimum longitude.
        if (element.lon < minLon)
        {
            minLon = element.lon;
        }

        // Find maximum longitude.
        if (element.lon > maxLon)
        {
            maxLon = element.lon;
        }
    });

    // Return the calculated geographic extremes.
    return {
        minLat: minLat,
        maxLat: maxLat,
        minLon: minLon,
        maxLon: maxLon
    };
}


// TASK 4: Calculate the four corners.

// Top left corner.
function findTopLeft(extents)
{
    return {
        lat: extents.maxLat,
        lon: extents.minLon
    };
}


// Top right corner.
function findTopRight(extents)
{
    return {
        lat: extents.maxLat,
        lon: extents.maxLon
    };
}


// Bottom left corner.
function findBottomLeft(extents)
{
    return {
        lat: extents.minLat,
        lon: extents.minLon
    };
}


// Bottom right corner.
function findBottomRight(extents)
{
    return {
        lat: extents.minLat,
        lon: extents.maxLon
    };
}
