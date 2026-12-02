// Model-space millimetres. View origins describe the positions on the drawing sheet.
drawings.bracket = {
  labels: [{"name":"Front · holed wall","x":115,"y":95},{"name":"Top","x":115,"y":24},{"name":"Side · exterior","x":25,"y":95}],
  notes: ["The notch height is a 10 mm teaching choice. The scan specifies its 40 mm width."],
  items: [
    // Front · holed wall
    {"kind":"path","p":[[115,95],[125,95],[125,105],[165,105],[165,95],[175,95],[175,170],[130,170],[115,155]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[115,115],[175,115]],"layer":"Object","view":0,"closed":false},
    {"kind":"circle","p":[[145,135]],"layer":"Object","view":0,"r":10},
    {"kind":"path","p":[[131,135],[159,135]],"layer":"Center","view":0,"closed":false},
    {"kind":"path","p":[[145,121],[145,149]],"layer":"Center","view":0,"closed":false},
    {"kind":"dim","p":[[115,95],[175,95],[145,88]],"layer":"Dimension","view":0},
    // Top
    {"kind":"path","p":[[115,24],[175,24],[175,64],[115,64]],"layer":"Object","view":1,"closed":true},
    {"kind":"path","p":[[115,49],[175,49]],"layer":"Object","view":1,"closed":false},
    {"kind":"path","p":[[130,49],[130,64]],"layer":"Object","view":1,"closed":false},
    {"kind":"circle","p":[[145,36.5]],"layer":"Object","view":1,"r":5},
    {"kind":"path","p":[[137,36.5],[153,36.5]],"layer":"Center","view":1,"closed":false},
    {"kind":"path","p":[[145,28.5],[145,44.5]],"layer":"Center","view":1,"closed":false},
    // Side · exterior
    {"kind":"path","p":[[25,95],[65,95],[65,115],[40,115],[40,170],[25,170]],"layer":"Object","view":2,"closed":true},
    {"kind":"path","p":[[25,125],[40,125]],"layer":"Hidden","view":2,"closed":false},
    {"kind":"path","p":[[25,145],[40,145]],"layer":"Hidden","view":2,"closed":false},
    {"kind":"path","p":[[47.5,95],[47.5,115]],"layer":"Hidden","view":2,"closed":false},
    {"kind":"path","p":[[57.5,95],[57.5,115]],"layer":"Hidden","view":2,"closed":false},
    {"kind":"dim","p":[[25,95],[25,170],[17,135]],"layer":"Dimension","view":2}
  ]
};
