// Exercise III. Model coordinates in millimetres.
drawings.revolved = {
  revision: "III2",
  labels: [{"name":"Square station"},{"name":"Hexagon station"},{"name":"Round station"}],
  notes: ["The manual gives no numerical dimensions for this figure. All sizes here are classroom examples in mm.","The breaks shorten the intervening lengths. Toggle hatching to distinguish the three cuts from the exterior strips."],
  items: [
    // Square station
    {"kind":"path","p":[[10,50],[32,38],[46,38],[48,41],[45,44],[47,47],[45,50],[48,53],[45,56],[48,59],[46,62],[32,62]],"layer":"Object","view":0,"closed":true},
    {"kind":"path","p":[[54,38],[78,38],[78,62],[54,62]],"layer":"Object","view":0,"closed":true},
    {"kind":"hatch","p":[[66.0,50.0]],"layer":"Hatch","view":0},
    {"kind":"path","p":[[66,34],[66,66]],"layer":"Center","view":0,"closed":false},
    {"kind":"path","p":[[8,50],[82,50]],"layer":"Center","view":0,"closed":false},
    // Hexagon station
    {"kind":"path","p":[[86,38],[88,41],[85,44],[87,47],[85,50],[88,53],[85,56],[88,59],[86,62],[128,62],[130,59],[127,56],[130,53],[127,50],[129,47],[127,44],[130,41],[128,38]],"layer":"Object","view":1,"closed":true},
    {"kind":"arc","p":[[105,62],[99,56],[105,50]],"layer":"Object","view":1},
    {"kind":"arc","p":[[105,50],[99,44],[105,38]],"layer":"Object","view":1},
    {"kind":"path","p":[[105,50],[127,50]],"layer":"Object","view":1,"closed":false},
    {"kind":"path","p":[[135,50],[141.928,38],[155.784,38],[162.712,50],[155.784,62],[141.928,62]],"layer":"Object","view":1,"closed":true},
    {"kind":"hatch","p":[[148,48]],"layer":"Hatch","view":1},
    {"kind":"path","p":[[148.856,34],[148.856,66]],"layer":"Center","view":1,"closed":false},
    {"kind":"path","p":[[132,50],[166,50]],"layer":"Center","view":1,"closed":false},
    // Round station
    {"kind":"path","p":[[170,38],[172,41],[169,44],[171,47],[169,50],[172,53],[169,56],[172,59],[170,62],[211,62],[213,59],[210,56],[213,53],[210,50],[212,47],[210,44],[213,41],[211,38]],"layer":"Object","view":2,"closed":true},
    {"kind":"arc","p":[[192,62],[198,56],[192,50]],"layer":"Object","view":2},
    {"kind":"arc","p":[[192,50],[198,44],[192,38]],"layer":"Object","view":2},
    {"kind":"path","p":[[169,50],[192,50]],"layer":"Object","view":2,"closed":false},
    {"kind":"circle","p":[[231,50]],"layer":"Object","view":2,"r":12},
    {"kind":"hatch","p":[[228,47]],"layer":"Hatch","view":2},
    {"kind":"path","p":[[231,34],[231,66]],"layer":"Center","view":2,"closed":false},
    {"kind":"path","p":[[216,50],[246,50]],"layer":"Center","view":2,"closed":false},
    {"kind":"path","p":[[251,38],[253,41],[250,44],[252,47],[250,50],[253,53],[250,56],[253,59],[251,62],[280,62]],"layer":"Object","view":2,"closed":false},
    {"kind":"arc","p":[[280,62],[292,50],[280,38]],"layer":"Object","view":2},
    {"kind":"path","p":[[280,38],[251,38]],"layer":"Object","view":2,"closed":false},
    {"kind":"path","p":[[280,38],[280,62]],"layer":"Object","view":2,"closed":false},
    {"kind":"path","p":[[248,50],[295,50]],"layer":"Center","view":2,"closed":false},
  ]
};
