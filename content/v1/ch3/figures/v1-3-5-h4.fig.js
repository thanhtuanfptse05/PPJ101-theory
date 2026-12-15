module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 350,
  "alt": "Mất đường tham chiếu cuối",
  "items": [
    {
      "box": {
        "x": 30,
        "y": 90,
        "w": 240,
        "h": 130
      },
      "lines": [
        "Trước",
        "a → h1, b → h1"
      ],
      "font": "sans",
      "size": 17,
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "box": {
        "x": 310,
        "y": 90,
        "w": 240,
        "h": 130
      },
      "lines": [
        "a = null",
        "b → h1 còn sống"
      ],
      "font": "sans",
      "size": 17,
      "fill": "orangeSoft",
      "stroke": "inner"
    },
    {
      "box": {
        "x": 590,
        "y": 90,
        "w": 240,
        "h": 130
      },
      "lines": [
        "b = null",
        "h1 có thể thu gom"
      ],
      "font": "sans",
      "size": 17,
      "fill": "greenSoft",
      "stroke": "result"
    },
    {
      "arrow": {
        "from": [
          272,
          155
        ],
        "to": [
          307,
          155
        ]
      },
      "color": "outer"
    },
    {
      "arrow": {
        "from": [
          552,
          155
        ],
        "to": [
          587,
          155
        ]
      },
      "color": "outer"
    },
    {
      "at": [
        430,
        280
      ],
      "text": "Đủ điều kiện ≠ được thu gom ngay",
      "font": "sans",
      "size": 20
    }
  ]
};
