// Model-space millimetres. View origins describe the positions on the drawing sheet.
drawings.section = {
  labels: [{"name":"Section A–A","x":110,"y":125},{"name":"Top · cutting plane through axis","x":110,"y":25},{"name":"Right side · exterior","x":15,"y":125}],
  notes: [],
  items: [
    // Section A–A
    {"kind":"path","p":[[110,125],[128,125],[128,165],[110,165]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[152,125],[170,125],[170,165],[152,165]],"layer":"Object","view":0,"closed":true},
    {"kind":"hatch","p":[[118,140]],"layer":"Hatch","view":0},
    {"kind":"hatch","p":[[160,140]],"layer":"Hatch","view":0},
    {"kind":"path","p":[[140,119],[140,171]],"layer":"Center","view":0,"closed":false},
    {"kind":"dim","p":[[110,125],[170,125],[140,119]],"layer":"Dimension","view":0},
    // Top · cutting plane through axis
    {"kind":"circle","p":[[140,55]],"layer":"Object","view":1,"r":30},
    {"kind":"circle","p":[[140,55]],"layer":"Object","view":1,"r":12},
    {"kind":"path","p":[[104,55],[176,55]],"layer":"Center","view":1,"closed":false},
    {"kind":"path","p":[[140,19],[140,91]],"layer":"Center","view":1,"closed":false},
    {"kind":"path","p":[[105,55],[105,48]],"layer":"Center","view":1,"closed":false},
    {"kind":"path","p":[[103.5,51],[105,48],[106.5,51]],"layer":"Center","view":1,"closed":false},
    {"kind":"path","p":[[175,55],[175,48]],"layer":"Center","view":1,"closed":false},
    {"kind":"path","p":[[173.5,51],[175,48],[176.5,51]],"layer":"Center","view":1,"closed":false},
    {"kind":"text","p":[[104,57]],"layer":"Dimension","view":1,"value":"A","size":3},
    {"kind":"text","p":[[174,57]],"layer":"Dimension","view":1,"value":"A","size":3},
    // Right side · exterior
    {"kind":"path","p":[[15,125],[75,125],[75,165],[15,165]],"layer":"Object","view":2,"closed":true},
    {"kind":"path","p":[[33,125],[33,165]],"layer":"Hidden","view":2,"closed":false},
    {"kind":"path","p":[[57,125],[57,165]],"layer":"Hidden","view":2,"closed":false},
    {"kind":"path","p":[[45,119],[45,171]],"layer":"Center","view":2,"closed":false}
  ]
};
