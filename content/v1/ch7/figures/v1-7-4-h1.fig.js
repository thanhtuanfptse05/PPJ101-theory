module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 270,
  "alt": "Hai biến, một mảng",
  "items": [
    {
      "at": [
        430,
        28
      ],
      "text": "Hai biến, một mảng",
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
        "a: tham chiếu A",
        "b: tham chiếu A"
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
        "Heap: mảng A",
        "0:9  |  1:7",
        "Sau b[0]=9"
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
    },
    {
      "arrow": {
        "from": [
          315,
          175
        ],
        "to": [
          498,
          175
        ]
      },
      "color": "inner"
    }
  ]
};
