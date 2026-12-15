module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 340,
  "alt": "Frame main và heap",
  "items": [
    {
      "at": [
        220,
        30
      ],
      "text": "Call stack",
      "font": "sans",
      "size": 18
    },
    {
      "at": [
        650,
        30
      ],
      "text": "Heap",
      "font": "sans",
      "size": 18
    },
    {
      "box": {
        "x": 70,
        "y": 70,
        "w": 300,
        "h": 210
      },
      "lines": [
        "main",
        "x = 7",
        "a → h1"
      ],
      "font": "sans",
      "size": 17,
      "fill": "purpleSoft",
      "stroke": "secant"
    },
    {
      "box": {
        "x": 550,
        "y": 110,
        "w": 270,
        "h": 120
      },
      "lines": [
        "h1: int[2]",
        "[0] = 3",
        "[1] = 5"
      ],
      "font": "sans",
      "size": 17,
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "arrow": {
        "from": [
          372,
          190
        ],
        "to": [
          548,
          165
        ]
      },
      "color": "outer"
    }
  ]
};
