const commands={
PLINE:['PL','Home → Draw → Polyline','Enter connected vertices. C closes to the first one.'],
LINE:['L','Home → Draw → Line','Connect two or more points. Press Enter at the next-point prompt to finish.'],
CIRCLE:['C','Home → Draw → Circle → Center, Radius','Enter centre, then radius.'],
ARC:['A','Home → Draw → Arc → 3-Point','Enter start point, a point on the arc, then end point.'],
DIMLINEAR:['DLI','Annotate → Dimensions → Linear','Select two extension-line origins, then the dimension-line position.'],
HATCH:['H','Home → Draw → Hatch','Pick an internal point in a closed material region.'],
TEXT:['TEXT','Annotate → Text → Single Line','Enter insertion point, height, rotation and text.'],
RECTANG:['REC','Home → Draw → Rectangle','Enter two opposite corners.'],
POLYGON:['POL','Home → Draw → Polygon','Choose the number of sides, centre, then inscribed or circumscribed radius.'],
TRIM:['TR','Home → Modify → Trim','Select a cutting edge, finish selection, then select the unwanted portion.'],
OFFSET:['O','Home → Modify → Offset','Enter distance, select object, then click the desired side.'],
FILLET:['F','Home → Modify → Fillet','Set Radius, then select the two edges near their intended corner.'],
LAYER:['LA','Home → Layers → Layer Properties','Create named layers and set linetype and weight.'],
LIMITS:['LIMITS','Command line','Enter lower-left and upper-right drawing limits.'],
UNITS:['UN','Application menu → Drawing Utilities → Units','Set decimal length and millimetres.'],
ZOOM:['Z','View → Navigate → Zoom','Use All for limits or Extents for existing objects.'],
PAN:['P','View → Navigate → Pan','Hold the mouse wheel and drag to reposition the display.'],
COPY:['CO','Home → Modify → Copy','Choose objects, base point and destination.'],
MIRROR:['MI','Home → Modify → Mirror','Choose geometry and two points defining the reflection axis.'],
MOVE:['M','Home → Modify → Move','Choose geometry, base point and destination.'],
EXTEND:['EX','Home → Modify → Extend','Select the limiting edge, then the end to extend.'],
CHAMFER:['CHA','Home → Modify → Chamfer','Set both distances, then select two adjacent lines.'],
ARRAYPOLAR:['ARRAYPOLAR','Home → Modify → Polar Array','Select an item and the array centre. Set item count and fill angle.'],
ERASE:['E','Home → Modify → Erase','Select objects and press Enter.'],
CHANGE:['CHANGE','Command line','Select objects, then Properties to change their attributes.'],
GRID:['F7','Status bar → Grid Display','Toggle the visual drafting grid.'],
SNAP:['F9','Status bar → Snap Mode','Toggle movement in snap increments.'],
OSNAP:['F3','Status bar → Object Snap','Toggle running object snaps.'],
DIST:['DI','Home → Utilities → Measure → Distance','Pick two points; read the reported distance.'],
QSAVE:['Ctrl+S','Quick Access → Save','Save the current drawing.']
};
const prep=[
['Start a metric drawing','Open AutoCAD 2020 for Windows. Click the gear on the status bar → Drafting & Annotation. Press Ctrl+N, select acadiso.dwt, then Open. Click the Model tab. Press Ctrl+9 only if the command line is hidden.'],
['Set units and limits','Type UNITS and press Enter. Choose Decimal, precision 0.00 and insertion scale Millimeters; click OK. Type LIMITS ↵ 0,0 ↵ 420,297 ↵. Type ZOOM ↵ A ↵. The A3 limits come from pp. 59–60. The inch-based example on p. 44 is a separate exercise.'],
['Set the coordinate system','Type UCS ↵ World ↵, then PLAN ↵ World ↵. On the status bar turn Dynamic Input (F12), Snap (F9) and running Object Snap (F3) off for the typed coordinates below. One drawing unit equals one millimetre.'],
['Load two linetypes','Type LINETYPE ↵. Click Load → File and select acadiso.lin. Select CENTER2; hold Ctrl and select HIDDEN2. Click OK, then OK in the manager.'],
['Create the working layers','Type LA ↵. Click New Layer, type Object and press Enter. Click its Lineweight cell, choose 0.50 mm, then OK. Repeat for every row in the layer table. To change a linetype click its Continuous cell, select the named type and click OK. Double-click Object to make it current. Close the manager.'],
['Set drawing properties','On Home → Properties set Color, Linetype and Lineweight to ByLayer. Type LTSCALE ↵ 1 ↵, then REGEN ↵. Type DIMTXT ↵ 2.5 ↵ and DIMASZ ↵ 2.5 ↵. Type HPSCALE ↵ 1 ↵ and HPANG ↵ 0 ↵. Use ANSI31 for a 45° general hatch.'],
['Name the drawing','Press Ctrl+Shift+S. Choose your lab folder and DWG format. Use the plate ID shown above as the filename. Click Save. Start a fresh DWG when changing plates.']
];
const layers=[['Object','Continuous','0.50'],['Hidden','HIDDEN2','0.25'],['Center','CENTER2','0.18'],['Dimension','Continuous','0.18'],['Hatch','Continuous','0.18'],['Detail','Continuous','0.18']];
const drills=[
['Grid, snap and zoom','Press F7 once and observe the grid toggle; press again to restore. Repeat with F9 for snap. Type Z ↵ W ↵ 25,30 ↵ 125,95 ↵. Hold the mouse wheel, drag, release. Type Z ↵ A ↵ to restore the sheet.'],
['Make a scratch line','Use Home → Layers and choose Object. Type L ↵ 180,50 ↵ 220,50 ↵ ↵. Make a vertical cutting edge with L ↵ 210,40 ↵ 210,80 ↵ ↵. Use these scratch lines for the editing drills.'],
['Trim then extend','Type TR ↵, click the vertical line near 210,70, press Enter, click the horizontal tip near 217,50, then Esc. Type U ↵ to undo. To practise EXTEND, draw L ↵ 180,60 ↵ 200,60 ↵ ↵. Type EX ↵, click the vertical line, Enter, click near 199,60, then Esc. The line should reach x = 210.'],
['Offset and copy','Type O ↵ 5 ↵, click near 190,50, then near 190,44. Press Esc. Type CO ↵, click the new line near 190,45, press Enter, type 180,45 ↵ 180,35 ↵, then Esc. The copied line is 10 mm below its source.'],
['Move and mirror','Type M ↵, click near 190,35, press Enter, type 180,35 ↵ 180,30 ↵. Type MI ↵, select that same line near 190,30, press Enter, type 225,20 ↵ 225,80 ↵ N ↵. Keep the source.'],
['Round and bevel corners','Type REC ↵ 250,30 ↵ 285,60 ↵. Type F ↵ R ↵ 5 ↵. Click the top edge near 280,60 then the right edge near 285,55. For the other top corner type CHA ↵ D ↵ 3 ↵ 3 ↵; select the top edge near 255,60 then left edge near 250,55.'],
['Create a polar array','Type C ↵ 325,55 ↵ 3 ↵. Type ARRAYPOLAR ↵, click the circle edge near 328,55, press Enter, then type 325,40 ↵. On Array Creation set Items to 4 and Fill Angle to 360. Click Close Array. Inspect four equally spaced holes.'],
['Change properties and erase','Type CHANGE ↵, click the mirror copy near 250,30 only if uniquely selectable; otherwise zoom and pick its midpoint near 260,30 using selection cycling (Ctrl+W toggles it). Press Enter, type P ↵ LA ↵ Detail ↵ ↵. Type E ↵, select the same line, press Enter. Press Ctrl+S.']
];
