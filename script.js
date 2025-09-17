require([
  "esri/Map",
  "esri/views/MapView",
  "esri/layers/FeatureLayer",
  "esri/widgets/Legend",
  "esri/widgets/LayerList"
], function(Map, MapView, FeatureLayer, Legend, LayerList) {

  // Neighborhoods layer
  const neighborhoods = new FeatureLayer({
    url: "https://services2.arcgis.com/bB9Y1bGKerz1PTl5/ArcGIS/rest/services/STL_Neighborhood/FeatureServer/0",
    title: "Neighborhoods",
    outFields: ["NHD_NAME","NHD_NUM","ANGLE","NHD_NUMTXT","NHD_NUM_ST","Shape__Area","Shape__Length"],
    popupTemplate: {
      title: "Neighborhood: {NHD_NAME}",
      content: `
        <strong>Neighborhood Number:</strong> {NHD_NUM}<br>
        <strong>Orientation Angle:</strong> {ANGLE}<br>
        <strong>Textual ID:</strong> {NHD_NUMTXT}<br>
        <strong>State Abbreviation:</strong> {NHD_NUM_ST}<br>
        <strong>Area (sq meters):</strong> {Shape__Area}<br>
        <strong>Perimeter (meters):</strong> {Shape__Length}
      `
    },
    renderer: {
      type: "simple",
      symbol: {
        type: "simple-fill",
        color: [51, 136, 255, 0.3],
        outline: { color: [51, 51, 51], width: 1 }
      }
    }
  });

  // Schools layer
  const schools = new FeatureLayer({
    url: "https://services2.arcgis.com/yL7v93RXrxlqkeDx/arcgis/rest/services/STL_City_Schools_2021_Students_6_6_2022/FeatureServer/0",
    title: "Schools",
    outFields: [
      "SchoolName","Address","School_Lev","Enroll_K12","FRL_Pct",
      "ELL_K12_Pc","IEP_Pct","Charter","Magnet",
      "Asian_Pct","Black_Pct","Hispan_Pct","White_Pct","MultRac_Pc"
    ],
    popupTemplate: {
      title: "{SchoolName}",
      content: `
        <strong>Address:</strong> {Address}<br>
        <strong>Level:</strong> {School_Lev}<br>
        <strong>Enrollment (K–12):</strong> {Enroll_K12}<br>
        <strong>Free/Reduced Lunch %:</strong> {FRL_Pct}%<br>
        <strong>ELL %:</strong> {ELL_K12_Pc}%<br>
        <strong>IEP %:</strong> {IEP_Pct}%<br>
        <strong>Charter:</strong> {Charter}<br>
        <strong>Magnet:</strong> {Magnet}<br>
        <strong>Demographics:</strong> Asian {Asian_Pct}%, Black {Black_Pct}%, Hispanic {Hispan_Pct}%, White {White_Pct}%, Multi-Racial {MultRac_Pc}%
      `
    },
    renderer: {
      type: "simple",
      symbol: {
        type: "simple-marker",
        color: "red",
        size: 8,
        outline: { color: "black", width: 1 }
      }
    }
  });

  // Create map
  const map = new Map({
    basemap: "streets-vector",
    layers: [neighborhoods, schools]
  });

  // Create view
  const view = new MapView({
    container: "viewDiv",
    map: map,
    center: [-90.1994, 38.6270],
    zoom: 10
  });

  // Add widgets
  const legend = new Legend({ view });
  view.ui.add(legend, "bottom-right");

  const layerList = new LayerList({ view });
  view.ui.add(layerList, "top-right");
});