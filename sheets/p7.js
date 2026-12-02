// Model-space millimetres. View origins describe the positions on the drawing sheet.
drawings.p7 = {
  labels: [{"name":"Front · E","x":25,"y":35},{"name":"Top · third angle","x":25,"y":104},{"name":"Side · S","x":215,"y":35}],
  notes: ["The plate prints 42 overall, 22 at the foot and 30 above the foot. These cannot all describe the same stack. This construction uses 42 and 22, giving 20 exposed. The bore is 24 deep. In the S view the lower 4 mm of each bore wall coincides with a visible fork edge; the visible line takes precedence. Measure from y = 77 to the hidden floor at y = 53 to check all 24 mm."],
  items: [
    // Front · E
    {"kind":"path","p":[[25,35],[175,35],[175,57],[136,57],[136,77],[64,77],[64,57],[25,57]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[64,35],[64,57]],"layer":"Object","view":0,"closed":false},
    {"kind":"path","p":[[136,35],[136,57]],"layer":"Object","view":0,"closed":false},
    {"kind":"path","p":[[76,53],[76,77]],"layer":"Hidden","view":0,"closed":false},
    {"kind":"path","p":[[124,53],[124,77]],"layer":"Hidden","view":0,"closed":false},
    {"kind":"path","p":[[76,53],[124,53]],"layer":"Hidden","view":0,"closed":false},
    {"kind":"path","p":[[100,30],[100,82]],"layer":"Center","view":0,"closed":false},
    {"kind":"dim","p":[[136,35],[136,77],[185,56]],"layer":"Dimension","view":0},
    {"kind":"dim","p":[[25,35],[25,57],[18,46]],"layer":"Dimension","view":0},
    // Top · third angle
    {"kind":"circle","p":[[100,140]],"layer":"Object","view":1,"r":36},
    {"kind":"circle","p":[[100,140]],"layer":"Object","view":1,"r":24},
    {"kind":"path","p":[[73.167,116],[25,116],[25,131],[55,131],[55,149],[25,149],[25,164],[73.167,164]],"layer":"Object","view":1,"closed":false},
    {"kind":"path","p":[[126.833,116],[175,116],[175,131],[145,131],[145,149],[175,149],[175,164],[126.833,164]],"layer":"Object","view":1,"closed":false},
    {"kind":"path","p":[[20,140],[180,140]],"layer":"Center","view":1,"closed":false},
    {"kind":"path","p":[[100,99],[100,181]],"layer":"Center","view":1,"closed":false},
    {"kind":"dim","p":[[25,116],[175,116],[100,97]],"layer":"Dimension","view":1},
    // Side · S
    {"kind":"path","p":[[215,35],[287,35],[287,77],[215,77]],"layer":"Object","view":2,"closed":true},
    {"kind":"path","p":[[227,35],[227,57],[275,57],[275,35]],"layer":"Object","view":2,"closed":false},
    {"kind":"path","p":[[242,35],[242,57]],"layer":"Object","view":2,"closed":false},
    {"kind":"path","p":[[260,35],[260,57]],"layer":"Object","view":2,"closed":false},
    {"kind":"path","p":[[227,57],[227,77]],"layer":"Hidden","view":2,"closed":false},
    {"kind":"path","p":[[275,57],[275,77]],"layer":"Hidden","view":2,"closed":false},
    {"kind":"path","p":[[227,53],[275,53]],"layer":"Hidden","view":2,"closed":false},
    {"kind":"path","p":[[251,30],[251,82]],"layer":"Center","view":2,"closed":false}
  ]
};
