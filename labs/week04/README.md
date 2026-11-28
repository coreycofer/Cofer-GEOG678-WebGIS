
# Lab 04 - JavaScript and JSON

**Course:** GEOG 678 - WebGIS  
**University:** Texas A&M University  
**Student:** Corey Cofer  

## Objective

Develop an interactive webpage using HTML and JavaScript
that reads an external geographic dataset and calculates
the four corners of a geographic bounding box.

## Learning Outcomes

- Build interactive webpages using JavaScript.
- Create and utilize JavaScript and JSON objects.
- Create and access arrays.
- Develop reusable functions with parameters.
- Apply loops and conditional statements.
- Read and process external geographic data.
- Calculate geographic bounding box coordinates.

## Technologies Used

- HTML
- JavaScript
- JSON
- Visual Studio Code
- Git and GitHub
- Microsoft Edge Developer Tools

## Assignment Files

| File | Description |
|---|---|
| [index.html](index.html) | Webpage and interactive button |
| [script.js](script.js) | JavaScript bounding box calculation functions |
| [data.js](data.js) | Instructor-provided geographic dataset |
| [console-output.png](console-output.png) | Screenshot of calculated results |

## Methodology

1. Load the geographic dataset from data.js.
2. Access the array of geographic point objects.
3. Iterate through the dataset using a forEach loop.
4. Identify minimum and maximum latitude and longitude.
5. Calculate the four bounding box corners.
6. Create a boundingBox output object.
7. Display the results in the browser console.

## Results

The geographic bounding box was calculated using five
geographic data points.

| Corner | Latitude | Longitude |
|---|---:|---:|
| Top Left | 30.61724 | -96.35613 |
| Top Right | 30.61724 | -96.33680 |
| Bottom Left | 30.60649 | -96.35613 |
| Bottom Right | 30.60649 | -96.33680 |

## Instructions for Running the Program

1. Download the assignment files into the same folder.
2. Open index.html in a web browser.
3. Press F12 to open Developer Tools.
4. Select the Console tab.
5. Click the Click Me! button.
6. Expand the boundingBox object to view the results.

---

[Return to Main Course Repository](../../README.md)
