// Exercise III. Model coordinates in millimetres.
drawings.broken = {
  revision: "III2",
  labels: [{"name":"Plan · four fixings"},{"name":"Local section"}],
  notes: ["The manual gives no numerical dimensions for this figure. All sizes here are classroom examples in mm.","Use short connected segments to approximate the break. No cutting-plane arrows are needed. The two Ø8 fixing holes on the viewing axis project onto one another, so their central hidden edges in the flange are 8 mm apart. The Ø16 axial bore is shown in the hub, ending at the top of the flange as on the manual plate."],
  items: [
    // Plan · four fixings
    {"kind":"circle","p":[[70,151]],"layer":"Object","view":0,"r":44},
    {"kind":"circle","p":[[70,151]],"layer":"Object","view":0,"r":8},
    {"kind":"circle","p":[[36,151]],"layer":"Object","view":0,"r":4},
    {"kind":"circle","p":[[104,151]],"layer":"Object","view":0,"r":4},
    {"kind":"circle","p":[[70,185]],"layer":"Object","view":0,"r":4},
    {"kind":"circle","p":[[70,117]],"layer":"Object","view":0,"r":4},
    {"kind":"arc","p":[[87.321,161],[50,151],[87.321,141]],"layer":"Object","view":0},
    {"kind":"path","p":[[87.321,161],[98,161],[98,141],[87.321,141]],"layer":"Object","view":0,"closed":false},
    {"kind":"path","p":[[76.245,146],[98,146]],"layer":"Hidden","view":0,"closed":false},
    {"kind":"path","p":[[76.245,156],[98,156]],"layer":"Hidden","view":0,"closed":false},
    {"kind":"path","p":[[23,151],[117,151]],"layer":"Center","view":0,"closed":false},
    {"kind":"path","p":[[70,104],[70,198]],"layer":"Center","view":0,"closed":false},
    // Local section
    {"kind":"path","p":[[26,23],[114,23],[114,33],[26,33]],"layer":"Object","view":1,"closed":true},
    {"kind":"path","p":[[32,23],[32,33]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[40,23],[40,33]],"layer":"Hidden","view":1,"closed":false},
    // The central projected fixing-hole pair is Ø8, not the Ø16 hub bore.
    {"kind":"path","p":[[66,23],[66,33]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[74,23],[74,33]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[100,23],[100,33]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[108,23],[108,33]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[50,33],[50,73],[74,73]],"layer":"Object","view":1,"closed":false},
    {"kind":"path","p":[[90,33],[90,39]],"layer":"Object","view":1,"closed":false},
    {"kind":"path","p":[[62,33],[62,73]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[78,33],[78,41]],"layer":"Hidden","view":1,"closed":false},
    {"kind":"path","p":[[74,73],[73,70],[75,67],[73,64],[75,61],[74,58],[76,55],[75,52],[76,48],[75,45],[78,41]],"layer":"Object","view":1,"closed":false},
    {"kind":"path","p":[[78,73],[90,73],[90,67],[98,67],[98,62],[78,62]],"layer":"Object","view":1,"closed":true},
    {"kind":"hatch","p":[[84,68]],"layer":"Hatch","view":1},
    {"kind":"path","p":[[78,52],[98,52],[98,47],[90,47],[90,39],[87,41],[84,40],[81,42],[78,41]],"layer":"Object","view":1,"closed":true},
    {"kind":"hatch","p":[[84,47]],"layer":"Hatch","view":1},
    {"kind":"path","p":[[98,52],[98,62]],"layer":"Object","view":1,"closed":false},
    {"kind":"path","p":[[70,19],[70,77]],"layer":"Center","view":1,"closed":false},
    {"kind":"path","p":[[70,57],[102,57]],"layer":"Center","view":1,"closed":false},
  ]
};
