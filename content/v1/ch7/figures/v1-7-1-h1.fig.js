module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 270,
  "alt": "Biến và đối tượng mảng",
  "items": [
    {
      "at": [
        430,
        28
      ],
      "text": "Biến và đối tượng mảng",
      "font": "sans",
      "size": 20,
      "weight": 700
    },
    {
      "box": {
        "x": 55,
        "y": 75,
        "w": 255,
        "h": 140
      },
      "lines": [
        "Frame main",
        "a: tham chiếu A"
      ],
      "font": "sans",
      "size": 18,
      "fill": "purpleSoft",
      "stroke": "secant"
    },
    {
      "box": {
        "x": 505,
        "y": 75,
        "w": 300,
        "h": 140
      },
      "lines": [
        "Heap: mảng A, length=3",
        "0:0  |  1:9  |  2:0",
        "Sau a[1]=9"
      ],
      "font": "sans",
      "size": 18,
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "arrow": {
        "from": [
          315,
          125
        ],
        "to": [
          498,
          125
        ]
      },
      "color": "outer"
    }
  ]
};
