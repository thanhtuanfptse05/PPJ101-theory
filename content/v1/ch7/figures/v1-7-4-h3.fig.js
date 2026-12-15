module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 210,
  "alt": "Gán lại không đổi bên gọi",
  "items": [
    {
      "at": [
        430,
        28
      ],
      "text": "Gán lại không đổi bên gọi",
      "font": "sans",
      "size": 20,
      "weight": 700,
      "color": "ink"
    },
    {
      "box": {
        "x": 40,
        "y": 65,
        "w": 240,
        "h": 78
      },
      "lines": [
        "main: a → A",
        "A:[4]"
      ],
      "size": 17,
      "font": "sans",
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "arrow": {
        "from": [
          284,
          104
        ],
        "to": [
          316,
          104
        ]
      },
      "color": "muted"
    },
    {
      "box": {
        "x": 320,
        "y": 65,
        "w": 240,
        "h": 78
      },
      "lines": [
        "reset: p → A",
        "p = new int[]{8}"
      ],
      "size": 17,
      "font": "sans",
      "fill": "orangeSoft",
      "stroke": "inner"
    },
    {
      "arrow": {
        "from": [
          564,
          104
        ],
        "to": [
          596,
          104
        ]
      },
      "color": "muted"
    },
    {
      "box": {
        "x": 600,
        "y": 65,
        "w": 240,
        "h": 78
      },
      "lines": [
        "Sau gán: p → B",
        "a vẫn → A"
      ],
      "size": 17,
      "font": "sans",
      "fill": "greenSoft",
      "stroke": "result"
    }
  ]
};
