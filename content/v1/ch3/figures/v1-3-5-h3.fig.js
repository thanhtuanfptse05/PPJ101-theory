module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 350,
  "alt": "Gán lại b không đổi a",
  "items": [
    {
      "at": [
        230,
        25
      ],
      "text": "main",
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
        "x": 70,
        "y": 70,
        "w": 300,
        "h": 210
      },
      "lines": [
        "a → h1",
        "b → h2"
      ],
      "font": "sans",
      "size": 17,
      "fill": "purpleSoft",
      "stroke": "secant"
    },
    {
      "box": {
        "x": 570,
        "y": 65,
        "w": 240,
        "h": 80
      },
      "lines": [
        "h1: [3]"
      ],
      "font": "sans",
      "size": 17,
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "box": {
        "x": 570,
        "y": 220,
        "w": 240,
        "h": 80
      },
      "lines": [
        "h2: [8]"
      ],
      "font": "sans",
      "size": 17,
      "fill": "greenSoft",
      "stroke": "result"
    },
    {
      "arrow": {
        "from": [
          372,
          125
        ],
        "to": [
          568,
          105
        ]
      },
      "color": "outer"
    },
    {
      "arrow": {
        "from": [
          372,
          225
        ],
        "to": [
          568,
          260
        ]
      },
      "color": "result"
    }
  ]
};
