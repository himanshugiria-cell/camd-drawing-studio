// Model-space millimetres. View origins describe the positions on the drawing sheet.
drawings.p6 = {
  labels: [{"name":"Front · arrow A","x":145,"y":145},{"name":"Top · below front","x":145,"y":17},{"name":"Right side","x":20,"y":145}],
  notes: [],
  items: [
    // Front · arrow A
    {"kind":"path","p":[[145,145],[255,145],[255,170],[145,170]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[170,145],[170,170]],"layer":"Object","view":0,"closed":false},
    {"kind":"path","p":[[230,145],[230,170]],"layer":"Object","view":0,"closed":false},
    {"kind":"path","p":[[145,170],[215,260],[255,260],[255,170]],"layer":"Object","view":0,"closed":false},
    {"kind":"circle","p":[[225,215]],"layer":"Object","view":0,"r":15},
    {"kind":"path","p":[[205,215],[245,215]],"layer":"Center","view":0,"closed":false},
    {"kind":"path","p":[[225,195],[225,235]],"layer":"Center","view":0,"closed":false},
    {"kind":"dim","p":[[145,145],[255,145],[200,137]],"layer":"Dimension","view":0},
    {"kind":"dim","p":[[255,170],[255,260],[265,215]],"layer":"Dimension","view":0},
    {"kind":"dim","p":[[225,215],[255,215],[239,239]],"layer":"Dimension","view":0},
    // Top · below front
    {"kind":"path","p":[[145,17],[170,17],[170,47],[230,47],[230,17],[255,17],[255,117],[145,117]],"layer":"Object","view":1,"closed":true},
    {"kind":"path","p":[[145,57],[255,57]],"layer":"Object","view":1,"closed":false},
    {"kind":"path","p":[[145,77],[255,77]],"layer":"Object","view":1,"closed":false},
    {"kind":"path","p":[[215,57],[215,77]],"layer":"Object","view":1,"closed":false},
    {"kind":"path","p":[[210,57],[210,77]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[240,57],[240,77]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[225,52],[225,82]],"layer":"Center","view":1,"closed":false},
    // Right side
    {"kind":"path","p":[[20,145],[120,145],[120,170],[20,170]],"layer":"Object","view":2,"closed":true},
    {"kind":"path","p":[[60,170],[80,170],[80,260],[60,260]],"layer":"Object","view":2,"closed":true},
    {"kind":"path","p":[[60,200],[80,200]],"layer":"Hidden","view":2,"closed":false},
    {"kind":"path","p":[[60,230],[80,230]],"layer":"Hidden","view":2,"closed":false},
    {"kind":"path","p":[[50,145],[50,170]],"layer":"Hidden","view":2,"closed":false}
  ]
};
