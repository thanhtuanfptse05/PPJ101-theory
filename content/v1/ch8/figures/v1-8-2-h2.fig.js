module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 210,
  "alt": "Tên trùng không cùng biến",
  "items": [
    {
      "at": [
        430,
        28
      ],
      "text": "Tên trùng không cùng biến",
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
        "Tham số size",
        "Trong frame:5"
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
        "this.size",
        "Field trên heap:0"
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
        "this.size=size",
        "Field nhận5"
      ],
      "size": 17,
      "font": "sans",
      "fill": "greenSoft",
      "stroke": "result"
    }
  ]
};
