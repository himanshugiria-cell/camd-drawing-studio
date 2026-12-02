// Model-space millimetres. View origins describe the positions on the drawing sheet.
drawings.commands = {
  labels: [{"name":"Sectioned training coupon","x":35,"y":40}],
  notes: [],
  items: [
    // Sectioned training coupon
    {"kind":"path","p":[[35,40],[115,40],[115,85],[35,85]],"layer":"Object","view":0,"closed":true},
    {"kind":"circle","p":[[75,62.5]],"layer":"Object","view":0,"r":10},
    {"kind":"hatch","p":[[45,50]],"layer":"Hatch","view":0,"holes":[{"p":[75,62.5],"r":10}]},
    {"kind":"path","p":[[30,62.5],[120,62.5]],"layer":"Center","view":0,"closed":false},
    {"kind":"path","p":[[75,34.5],[75,90.5]],"layer":"Center","view":0,"closed":false},
    {"kind":"dim","p":[[35,40],[115,40],[75,32]],"layer":"Dimension","view":0}
  ]
};
