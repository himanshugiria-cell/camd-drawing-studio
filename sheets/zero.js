// Model-space millimetres. View origins describe the positions on the drawing sheet.
drawings.zero = {
  labels: [{"name":"Drawing frame","x":10,"y":15}],
  notes: [],
  items: [
    // Drawing frame
    {"kind":"path","p":[[10,15],[400,15],[400,275],[10,275]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[255,15],[400,15],[400,50],[255,50]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[255,32],[400,32]],"layer":"Object","view":0,"closed":false},
    {"kind":"path","p":[[335,15],[335,32]],"layer":"Object","view":0,"closed":false},
    {"kind":"dim","p":[[10,275],[400,275],[200,283]],"layer":"Dimension","view":0},
    {"kind":"text","p":[[259,36]],"layer":"Dimension","view":0,"value":"CAMD / SHEET 00","size":4},
    {"kind":"text","p":[[259,21]],"layer":"Dimension","view":0,"value":"1:1 / mm","size":3},
    {"kind":"text","p":[[337,21]],"layer":"Dimension","view":0,"value":"First angle","size":3}
  ]
};
