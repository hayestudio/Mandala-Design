/*
  DESIGNS: the list of designs shown on the site.

  To add a design (M1, M3, ...):
    1. Export it from Blender as a .glb and put the file in the "models" folder.
    2. Copy the whole { ... } block below, paste it after the last one (with a comma between them),
       and change the id, name, model file, spec text and colors.
  The design switcher appears on the page by itself once there are two or more designs.

  Fields
    id          short name used in the web address, for example  yoursite/#m2
    name        label on the switcher button
    model       path to the .glb file
    spec        line shown under the page title (Ø = diameter sign, · = dot)
    boardNote   small text under "Board" in the part list
    nailNote    small text under "Nails" in the part list
    original    the design's own colors: board, nails and one color per thread layer, in order
    layerInfo   optional, one entry per thread layer: x = mm from the center, z = mm above the board
    parts       patterns that find the parts inside the .glb by their Blender names
                (board, nails, and thread; the thread pattern's brackets capture the layer number)
    woodBoard   true when the board's UV map is top-down (the updated Blender script does this).
                It lets the tree-ring wood boards show on this design.
*/
window.DESIGNS = [
  {
    id: "m2",
    name: "M2",
    model: "models/m2.glb",
    spec: "Ø 40 cm board · 180 nails · 8 thread layers",
    boardNote: "40 cm x 1.6 cm",
    nailNote: "51 mm, 180 nails",
    original: {
      board: "#080808",
      nails: "#080808",
      layers: ["#000C22", "#001F5B", "#0E329E", "#0066CC", "#2196F3", "#72BCF7", "#C2E2FC", "#FFFFFF"]
    },
    layerInfo: [
      { x: 90.0, z: 3.9 }, { x: 101, z: 7.9 }, { x: 111, z: 12.5 }, { x: 123, z: 17.0 },
      { x: 134, z: 21.4 }, { x: 146, z: 25.8 }, { x: 158, z: 30.0 }, { x: 169, z: 34.6 }
    ],
    parts: { board: "^Board", nails: "^Nail", thread: "^Thread_3_(\\d+)" },
    woodBoard: true
  }
];
