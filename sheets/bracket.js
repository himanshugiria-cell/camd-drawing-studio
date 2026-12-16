// Model-space millimetres. View origins describe the positions on the drawing sheet.
drawings.bracket = {
  labels: [{"name":"Front · holed wall","x":115,"y":95},{"name":"Top","x":115,"y":24},{"name":"Side · exterior","x":25,"y":95}],
  notes: ["Page 62 specifies a 40 mm wide notch. This construction assumes a 10 mm high notch through the full 40 mm depth. The Ø10 bore opens into the notch, so its hidden edges stop at the notch roof. In the right-side view, the far chamfer edge is hidden at height 60 mm."],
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
    {"kind":"path","p":[[47.5,105],[47.5,115]],"layer":"Hidden","view":2,"closed":false},
    {"kind":"path","p":[[57.5,105],[57.5,115]],"layer":"Hidden","view":2,"closed":false},
    {"kind":"dim","p":[[25,95],[25,170],[17,135]],"layer":"Dimension","view":2},
    // Append projected edges to preserve existing checklist IDs.
    {"kind":"path","p":[[140,105],[140,115]],"layer":"Hidden","view":0,"closed":false},
    {"kind":"path","p":[[150,105],[150,115]],"layer":"Hidden","view":0,"closed":false},
    {"kind":"path","p":[[135,49],[135,64]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[155,49],[155,64]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[125,24],[125,64]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[165,24],[165,64]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[25,105],[65,105]],"layer":"Hidden","view":2,"closed":false},
    {"kind":"path","p":[[25,155],[40,155]],"layer":"Hidden","view":2,"closed":false}
  ]
};
