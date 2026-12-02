// Model-space millimetres. View origins describe the positions on the drawing sheet.
drawings.spanner = {
  labels: [{"name":"Spanner · plan","x":45,"y":65}],
  notes: ["The slot begins 30 mm from the large centre and the shoulder fillets use R8 in this teaching construction. The manual leaves these two values open."],
  items: [
    // Spanner · plan
    {"kind":"circle","p":[[45,65]],"layer":"Object","view":0,"r":30},
    {"kind":"circle","p":[[174,65]],"layer":"Object","view":0,"r":20},
    {"kind":"path","p":[[68.094,65],[56.547,85],[33.453,85],[21.906,65],[33.453,45],[56.547,45]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[174,80],[159.734,69.635],[165.183,52.865],[182.817,52.865],[188.266,69.635]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[80,70],[140,70]],"layer":"Object","view":0,"closed":false},
    {"kind":"path","p":[[80,60],[140,60]],"layer":"Object","view":0,"closed":false},
    {"kind":"arc","p":[[80,70],[75,65],[80,60]],"layer":"Object","view":0},
    {"kind":"arc","p":[[140,60],[145,65],[140,70]],"layer":"Object","view":0},
    {"kind":"path","p":[[78.466,55],[152.552,55]],"layer":"Object","view":0,"closed":false},
    {"kind":"arc","p":[[71.421,50.789],[74.362,53.867],[78.466,55]],"layer":"Object","view":0},
    {"kind":"arc","p":[[158.68,52.143],[155.933,54.251],[152.552,55]],"layer":"Object","view":0},
    {"kind":"path","p":[[78.466,75],[152.552,75]],"layer":"Object","view":0,"closed":false},
    {"kind":"arc","p":[[71.421,79.211],[74.362,76.133],[78.466,75]],"layer":"Object","view":0},
    {"kind":"arc","p":[[158.68,77.857],[155.933,75.749],[152.552,75]],"layer":"Object","view":0},
    {"kind":"path","p":[[10,65],[80,65]],"layer":"Center","view":0,"closed":false},
    {"kind":"path","p":[[45,30],[45,100]],"layer":"Center","view":0,"closed":false},
    {"kind":"path","p":[[151,65],[197,65]],"layer":"Center","view":0,"closed":false},
    {"kind":"path","p":[[174,42],[174,88]],"layer":"Center","view":0,"closed":false},
    {"kind":"dim","p":[[45,65],[174,65],[110,102]],"layer":"Dimension","view":0},
    {"kind":"dim","p":[[75,65],[145,65],[110,48]],"layer":"Dimension","view":0}
  ]
};
