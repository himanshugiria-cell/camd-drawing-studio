// Model-space millimetres. View origins describe the positions on the drawing sheet.
drawings.bolt = {
  labels: [{"name":"Bolt, washer and nut · elevation","x":90,"y":60},{"name":"End view","x":36,"y":60}],
  notes: ["Use D = 20 and L = 80 mm for this demonstration. The manual gives head thickness 0.75D, thread length 2D, washer thickness 0.15D, nut length D, end-view diameters 2D and 2D + 4. The thin three-quarter arc denotes the thread root in the end view. The elevation simplifies the curved chamfer edges."],
  items: [
    // Bolt, washer and nut · elevation
    {"kind":"path","p":[[90,40],[105,40],[105,80],[90,80]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[105,50],[185,50],[185,70],[105,70]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[145,52],[185,52]],"layer":"Detail","view":0,"closed":false},
    {"kind":"path","p":[[145,68],[185,68]],"layer":"Detail","view":0,"closed":false},
    {"kind":"path","p":[[158,38],[161,38],[161,50],[158,50]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[161,40],[181,40],[181,50],[161,50]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[158,70],[161,70],[161,82],[158,82]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[161,70],[181,70],[181,80],[161,80]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[90,43],[92,40]],"layer":"Object","view":0,"closed":false},
    {"kind":"path","p":[[92,40],[105,40]],"layer":"Object","view":0,"closed":false},
    {"kind":"path","p":[[178,40],[181,43]],"layer":"Object","view":0,"closed":false},
    {"kind":"path","p":[[90,77],[92,80]],"layer":"Object","view":0,"closed":false},
    {"kind":"path","p":[[92,80],[105,80]],"layer":"Object","view":0,"closed":false},
    {"kind":"path","p":[[178,80],[181,77]],"layer":"Object","view":0,"closed":false},
    {"kind":"hatch","p":[[159,43]],"layer":"Hatch","view":0},
    {"kind":"hatch","p":[[159,75]],"layer":"Hatch","view":0},
    {"kind":"path","p":[[84.5,60],[190.5,60]],"layer":"Center","view":0,"closed":false},
    {"kind":"dim","p":[[105,50],[185,50],[145,28]],"layer":"Dimension","view":0},
    {"kind":"dim","p":[[90,80],[105,80],[97,86]],"layer":"Dimension","view":0},
    {"kind":"dim","p":[[158,82],[161,82],[159,89]],"layer":"Dimension","view":0},
    // End view
    {"kind":"circle","p":[[36,60]],"layer":"Object","view":1,"r":22},
    {"kind":"path","p":[[36,80],[18.679,70],[18.679,50],[36,40],[53.321,50],[53.321,70]],"layer":"Object","view":1,"closed":true},
    {"kind":"circle","p":[[36,60]],"layer":"Object","view":1,"r":10},
    {"kind":"arc","p":[[44,60],[28,60],[36,52]],"layer":"Detail","view":1},
    {"kind":"path","p":[[11,60],[61,60]],"layer":"Center","view":1,"closed":false},
    {"kind":"path","p":[[36,35],[36,85]],"layer":"Center","view":1,"closed":false}
  ]
};
