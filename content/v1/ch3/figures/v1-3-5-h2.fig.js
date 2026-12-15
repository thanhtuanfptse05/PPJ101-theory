module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 360,
  "alt": "Tham số là bản sao tham chiếu",
  "items": [
    {
      "at": [
        220,
        25
      ],
      "text": "Call stack",
      "font": "sans",
      "size": 18
    },
    {
      "at": [
        650,
        25
      ],
      "text": "Heap",
      "font": "sans",
      "size": 18
    },
    {
      "box": {
        "x": 60,
        "y": 55,
        "w": 320,
        "h": 110
      },
      "lines": [
        "change(p)",
        "p → h1"
      ],
      "font": "sans",
      "size": 17,
      "fill": "orangeSoft",
      "stroke": "inner"
    },
    {
      "box": {
        "x": 60,
        "y": 195,
        "w": 320,
        "h": 110
      },
      "lines": [
        "main",
        "a → h1"
      ],
      "font": "sans",
      "size": 17,
      "fill": "purpleSoft",
      "stroke": "secant"
    },
    {
      "box": {
        "x": 570,
        "y": 125,
        "w": 240,
        "h": 110
      },
      "lines": [
        "h1: int[1]",
        "[0] = 9"
      ],
      "font": "sans",
      "size": 17,
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "arrow": {
        "from": [
          382,
          110
        ],
        "to": [
          568,
          160
        ]
      },
      "color": "inner"
    },
    {
      "arrow": {
        "from": [
          382,
          250
        ],
        "to": [
          568,
          195
        ]
      },
      "color": "secant"
    }
  ]
};
