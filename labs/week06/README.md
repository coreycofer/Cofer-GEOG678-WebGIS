
# Lab 06 - GeoJSON and Interactive Web Mapping

**Course:** GEOG 678 - WebGIS  
**University:** Texas A&M University  
**Student:** Corey Cofer

## Objective

Develop interactive web mapping applications using
GeoJSON, Leaflet, JavaScript, HTML, CSS and
OpenStreetMap.

## Learning Outcomes

- Understand GeoJSON structure and geometry types.
- Import external geographic datasets.
- Apply attribute-based symbology.
- Filter geographic features.
- Create interactive choropleth maps.
- Implement mouseover, mouseout and click events.
- Develop dynamic information controls.
- Generate thematic map legends.
- Zoom to geographic feature boundaries.
- Identify and troubleshoot dataset variables
  and attribute field names.

## Technologies Used

- HTML
- CSS
- JavaScript
- GeoJSON
- Leaflet 1.9.4
- OpenStreetMap
- Visual Studio Code
- Microsoft Live Preview
- Browser Developer Tools
- Git and GitHub

## Assignment Files

| File | Description |
|---|---|
| [Tutorial_1.html](Tutorial_1.html) | Using GeoJSON with Leaflet |
| [Tutorial_2.html](Tutorial_2.html) | Interactive Choropleth Map |
| [Custom_Map.html](Custom_Map.html) | Interactive TAMU Building Map |
| [us-states.js](us-states.js) | United States GeoJSON dataset |
| [tamubuildings.js](tamubuildings.js) | TAMU building footprint GeoJSON dataset |

## Tutorial 1 - Using GeoJSON with Leaflet

Developed an interactive web map demonstrating
GeoJSON geometry, attributes, styling and filtering.

### Features

- GeoJSON point, line and polygon geometries.
- Custom line and polygon symbology.
- Attribute-based polygon styling.
- Custom circular point markers.
- Attribute-based popups.
- Boolean feature filtering.
- Geographic layer ordering.

![Tutorial 1 Screenshot](Tutorial_1_Screenshot.png)

## Tutorial 2 - Interactive Choropleth Map

Developed an interactive thematic map displaying
United States population density using an external
GeoJSON dataset.

### Features

- External state boundary dataset.
- Population density classifications.
- Graduated color symbology.
- State highlighting on mouse hover.
- Automatic restoration of original symbology.
- Click-to-zoom functionality.
- Dynamic population density information control.
- Population density legend.

![Tutorial 2 Screenshot](Tutorial_2_Screenshot.png)

## Custom Texas A&M Building Map

Developed an interactive campus mapping application
using external TAMU building footprint data.

### Features

- Texas A&M-themed maroon header.
- Campus-centered map extent.
- External TAMU building GeoJSON layer.
- Maroon building footprint symbology.
- Gold highlighting on mouse hover.
- Automatic restoration of building symbology.
- Click-to-zoom building functionality.
- Dynamic building information control.
- Building name and abbreviation display.

### Initial Map View

| Parameter | Value |
|---|---|
| Latitude | 30.6188 |
| Longitude | -96.3365 |
| Zoom Level | 15 |
| Building Color | #500000 |
| Highlight Color | #D6A343 |

### Dataset Attributes

The external TAMU building dataset is stored in
the JavaScript variable `tamu`.

| Attribute | Description |
|---|---|
| BldgName | Building name |
| BldgAbbr | Building abbreviation |
| Number | Building identification number |
| Entries | Entries attribute |

The building information control retrieves the
building name and abbreviation directly from
the GeoJSON feature properties.

Missing or empty building abbreviations are
displayed as N/A.

![Custom TAMU Map Screenshot](Custom_Map_Screenshot.png)

## Troubleshooting and Lessons Learned

- GeoJSON uses longitude and latitude coordinate order.
- JavaScript variable and attribute names are
  case-sensitive.
- Browser Developer Tools can be used to inspect
  geographic datasets and feature properties.
- Geographic layer ordering can affect feature
  interaction and popup accessibility.
- Event handler functions must be properly defined
  and connected to geographic layers.
- External datasets must be correctly referenced
  within the HTML document.

## Running the Applications

1. Download the HTML files and supporting datasets.
2. Open the repository in Visual Studio Code.
3. Launch the desired HTML file using Microsoft
   Live Preview.
4. Interact with the geographic features.

An internet connection is required to load Leaflet
and OpenStreetMap basemap tiles.

## References

- [Using GeoJSON with Leaflet](https://leafletjs.com/examples-v1/geojson/)
- [Interactive Choropleth Map](https://leafletjs.com/examples-v1/choropleth/)
- [Leaflet Documentation](https://leafletjs.com/reference.html)
- [OpenStreetMap](https://www.openstreetmap.org/)
- TAMU Building GeoJSON - GEOG 678 Course Materials

---

[Return to Main Course Repository](../../README.md)
