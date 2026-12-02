// Model-space millimetres. View origins describe the positions on the drawing sheet.
drawings.threads = {
  labels: [{"name":"Square","x":25,"y":45},{"name":"Acme · 29°","x":115,"y":45},{"name":"Trapezoidal · 30°","x":205,"y":45},{"name":"Buttress · 45°","x":295,"y":45}],
  notes: [],
  items: [
    // Square
    {"kind":"path","p":[[25,45],[25,53],[26,53],[26,58],[31,58],[31,53],[36,53],[36,58],[41,58],[41,53],[46,53],[46,58],[51,58],[51,53],[55,53],[55,45]],"layer":"Object","view":0,"closed":true},
    {"kind":"hatch","p":[[28,49]],"layer":"Hatch","view":0},
    {"kind":"dim","p":[[26,58],[36,58],[31,68]],"layer":"Dimension","view":0},
    // Acme · 29°
    {"kind":"path","p":[[115,45],[115,53],[116,53],[117.293,58],[121,58],[122.293,53],[126,53],[127.293,58],[131,58],[132.293,53],[136,53],[137.293,58],[141,58],[142.293,53],[145,53],[145,45]],"layer":"Object","view":1,"closed":true},
    {"kind":"hatch","p":[[118,49]],"layer":"Hatch","view":1},
    {"kind":"dim","p":[[116,58],[126,58],[121,68]],"layer":"Dimension","view":1},
    // Trapezoidal · 30°
    {"kind":"path","p":[[205,45],[205,53],[206,53],[207.34,58],[211,58],[212.34,53],[216,53],[217.34,58],[221,58],[222.34,53],[226,53],[227.34,58],[231,58],[232.34,53],[235,53],[235,45]],"layer":"Object","view":2,"closed":true},
    {"kind":"hatch","p":[[208,49]],"layer":"Hatch","view":2},
    {"kind":"dim","p":[[206,58],[216,58],[211,68]],"layer":"Dimension","view":2},
    // Buttress · 45°
    {"kind":"path","p":[[295,45],[295,53],[296,53],[296,60.5],[297,60.5],[304.5,53],[306,53],[306,60.5],[307,60.5],[314.5,53],[316,53],[316,60.5],[317,60.5],[324.5,53],[325,53],[325,45]],"layer":"Object","view":3,"closed":true},
    {"kind":"hatch","p":[[298,49]],"layer":"Hatch","view":3},
    {"kind":"dim","p":[[296,60.5],[306,60.5],[301,68]],"layer":"Dimension","view":3}
  ]
};
