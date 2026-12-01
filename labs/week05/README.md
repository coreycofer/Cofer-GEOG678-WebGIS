
# Lab 05 - Leaflet Web Mapping

**Course:** GEOG 678 - WebGIS  
**University:** Texas A&M University  
**Student:** Corey Cofer

## Objective

Develop interactive web mapping applications using
Leaflet, JavaScript, HTML, CSS and OpenStreetMap.

## Learning Outcomes

- Initialize and configure Leaflet web maps.
- Display OpenStreetMap basemap tiles.
- Create markers, circles and polygons.
- Configure interactive popups.
- Implement map click events.
- Utilize browser geolocation.
- Develop responsive web maps.
- Create custom marker icons.
- Integrate mapping functions into a custom web application.

## Technologies Used

- HTML
- CSS
- JavaScript
- Leaflet 1.9.4
- OpenStreetMap
- Visual Studio Code
- Microsoft Live Preview
- Browser Developer Tools
- Git and GitHub

## Assignment Files

| File | Description |
|---|---|
| [Tutorial_1.html](Tutorial_1.html) | Leaflet Quick Start Guide |
| [Tutorial_2.html](Tutorial_2.html) | Leaflet on Mobile |
| [Tutorial_3.html](Tutorial_3.html) | Markers with Custom Icons |
| [Custom_Map.html](Custom_Map.html) | Custom Texas A&M Web Map |

## Tutorial 1 - Leaflet Quick Start Guide

Developed an interactive map of London featuring
a marker, circle, polygon, interactive popups
and a map click event displaying geographic coordinates.

![Tutorial 1 Screenshot](Tutorial_1_Screenshot.png)

## Tutorial 2 - Leaflet on Mobile

Developed a responsive, fullscreen web map utilizing
browser geolocation, a location marker, an accuracy
circle and an interactive popup.

Geolocation was tested using an emulated location
near Kyle Field at Texas A&M University through
browser Developer Tools for privacy and testing purposes.

![Tutorial 2 Screenshot](Tutorial_2_Screenshot.png_emulated%20location%20using%20dev%20tools.png)

## Tutorial 3 - Markers with Custom Icons

Developed an interactive map featuring three custom
leaf icons, reusable icon properties, shadows
and individual marker popups.

![Tutorial 3 Screenshot](Tutorial_3_Screenshot.png)

### Supporting Icon Files

- [Green Leaf](leaf-green.png)
- [Orange Leaf](leaf-orange.png)
- [Red Leaf](leaf-red.png)
- [Leaf Shadow](leaf-shadow.png)

## Custom Texas A&M Web Map

Integrated the three Leaflet tutorials into a
custom interactive Texas A&M campus mapping application.

### Features

- Responsive map layout.
- Texas A&M-themed header.
- Automatic browser geolocation.
- Location accuracy circle and popup.
- Kyle Field circle with popup.
- Custom O&M Building icon with popup.
- Custom Academic Building icon with popup.
- Interactive latitude and longitude popups.
- Geolocation error handling.
- Return to TAMU Campus navigation button.

### Campus Coordinates

| Landmark | Latitude | Longitude |
|---|---:|---:|
| Kyle Field | 30.6084 | -96.3402 |
| O&M Building | 30.6179 | -96.3386 |
| Academic Building | 30.6159 | -96.3413 |

Geolocation was tested using browser location emulation.

![Custom Web Map Screenshot](Custom_Map_Screenshot.png)

## Running the Applications

1. Download the HTML files and supporting icon images.
2. Open the repository in Visual Studio Code.
3. Launch the desired HTML file using Microsoft Live Preview.
4. Allow browser location access when appropriate.
5. Interact with the map features and popups.

An internet connection is required to load Leaflet
and OpenStreetMap basemap tiles.

## References

- [Leaflet Quick Start Guide](https://leafletjs.com/examples-v1/quick-start/)
- [Leaflet on Mobile](https://leafletjs.com/examples-v1/mobile/)
- [Markers with Custom Icons](https://leafletjs.com/examples-v1/custom-icons/)
- [OpenStreetMap](https://www.openstreetmap.org/)

---

[Return to Main Course Repository](../../README.md)
