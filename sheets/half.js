// Exercise III. Model coordinates in millimetres.
drawings.half = {
  revision: "III2",
  labels: [{"name":"Plan · quarter cut"},{"name":"Half elevation"}],
  notes: ["The manual gives no numerical dimensions for this figure. All sizes here are classroom examples in mm.","Before hatching, use the axis as the straight boundary. The L-shaped cutting trace takes precedence over the centreline. The exterior half remains clear."],
  items: [
    // Plan · quarter cut
    {"kind":"circle","p":[[70,127]],"layer":"Object","view":0,"r":40},
    {"kind":"circle","p":[[70,127]],"layer":"Object","view":0,"r":20},
    {"kind":"path","p":[[26,127],[70,127]],"layer":"Center","view":0,"closed":false},
    {"kind":"path","p":[[70,127],[70,171]],"layer":"Center","view":0,"closed":false},
    {"kind":"path","p":[[70,82],[70,127],[115,127]],"layer":"Cutting","view":0,"closed":false},
    {"kind":"path","p":[[115,127],[115,135]],"layer":"Arrow","view":0,"closed":false},
    {"kind":"path","p":[[114,132],[115,135],[116,132]],"layer":"Arrow","view":0,"closed":false},
    // Half elevation
    {"kind":"path","p":[[70,30],[30,30],[50,56],[70,56]],"layer":"Object","view":1,"closed":false},
    {"kind":"path","p":[[70,30],[110,30],[90,56],[70,56]],"layer":"Object","view":1,"closed":false},
    {"kind":"path","p":[[70,30],[70,56]],"layer":"Center","view":1,"closed":false},
    {"kind":"hatch","p":[[85,40]],"layer":"Hatch","view":1,"area":[[70,30],[110,30],[90,56],[70,56]]},
    {"kind":"dim","p":[[30,30],[110,30],[70,21]],"layer":"Dimension","view":1},
  ]
};
