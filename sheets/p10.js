// Model-space millimetres. View origins describe the positions on the drawing sheet.
drawings.p10 = {
  labels: [{"name":"Front · S","x":170,"y":145},{"name":"Side · F","x":20,"y":145},{"name":"Top","x":170,"y":12}],
  notes: ["The 100 mm offset is measured along the arm. The underside arm-to-boss blend and slope transition are schematic where the scan gives no radius or intersection dimension."],
  items: [
    // Front · S
    {"kind":"path","p":[[170,145],[245,145],[245,163],[170,163]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[201.5,163],[213.5,163],[213.5,209],[201.5,209]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[189.5,184],[225.5,184],[225.5,209],[189.5,209]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[196.5,184],[196.5,209]],"layer":"Hidden","view":0,"closed":false},
    {"kind":"path","p":[[218.5,184],[218.5,209]],"layer":"Hidden","view":0,"closed":false},
    {"kind":"path","p":[[207.5,175],[207.5,215]],"layer":"Center","view":0,"closed":false},
    {"kind":"dim","p":[[170,145],[201.5,209],[162,177]],"layer":"Dimension","view":0},
    // Side · F
    {"kind":"path","p":[[20,145],[32,145],[32,151],[64,151],[64,145],[76,145],[76,163],[20,163]],"layer":"Object","view":1,"closed":true},
    {"kind":"path","p":[[20,163],[84,209],[120,209],[120,184],[94,184],[68,163]],"layer":"Object","view":1,"closed":true},
    {"kind":"path","p":[[102,184],[138,184],[138,209],[102,209]],"layer":"Object","view":1,"closed":true},
    {"kind":"path","p":[[109,184],[109,209]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[131,184],[131,209]],"layer":"Hidden","view":1,"closed":false},
    // Top
    {"kind":"path","p":[[170,12],[245,12],[245,68],[170,68]],"layer":"Object","view":2,"closed":true},
    {"kind":"circle","p":[[185,40]],"layer":"Object","view":2,"r":6},
    {"kind":"circle","p":[[230,40]],"layer":"Object","view":2,"r":6},
    {"kind":"circle","p":[[207.5,112]],"layer":"Object","view":2,"r":18},
    {"kind":"circle","p":[[207.5,112]],"layer":"Object","view":2,"r":11},
    {"kind":"path","p":[[201.5,12],[201.5,95.03]],"layer":"Object","view":2,"closed":false},
    {"kind":"path","p":[[213.5,12],[213.5,95.03]],"layer":"Object","view":2,"closed":false},
    {"kind":"path","p":[[177,40],[193,40]],"layer":"Center","view":2,"closed":false},
    {"kind":"path","p":[[185,32],[185,48]],"layer":"Center","view":2,"closed":false},
    {"kind":"path","p":[[222,40],[238,40]],"layer":"Center","view":2,"closed":false},
    {"kind":"path","p":[[230,32],[230,48]],"layer":"Center","view":2,"closed":false},
    {"kind":"path","p":[[185.5,112],[229.5,112]],"layer":"Center","view":2,"closed":false},
    {"kind":"path","p":[[207.5,90],[207.5,134]],"layer":"Center","view":2,"closed":false},
    {"kind":"dim","p":[[170,12],[245,12],[206,6]],"layer":"Dimension","view":2},
    // Append projected edges to preserve existing checklist IDs.
    {"kind":"path","p":[[179,151],[179,163]],"layer":"Hidden","view":0,"closed":false},
    {"kind":"path","p":[[191,151],[191,163]],"layer":"Hidden","view":0,"closed":false},
    {"kind":"path","p":[[224,151],[224,163]],"layer":"Hidden","view":0,"closed":false},
    {"kind":"path","p":[[236,151],[236,163]],"layer":"Hidden","view":0,"closed":false},
    {"kind":"path","p":[[42,151],[42,163]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[54,151],[54,163]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[170,151],[245,151]],"layer":"Hidden","view":0,"closed":false},
    {"kind":"path","p":[[170,24],[245,24]],"layer":"Hidden","view":2,"closed":false},
    {"kind":"path","p":[[170,56],[245,56]],"layer":"Hidden","view":2,"closed":false}
  ]
};
