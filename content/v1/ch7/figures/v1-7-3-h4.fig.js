module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 345,
  "alt": "Trung bình có điều kiện",
  "items": [
    {
      "at": [
        430,
        28
      ],
      "text": "Trung bình có điều kiện",
      "font": "sans",
      "size": 20,
      "weight": 700
    },
    {
      "box": {
        "x": 310,
        "y": 70,
        "w": 240,
        "h": 85
      },
      "lines": [
        "Duyệt và đếm",
        "sum, n"
      ],
      "size": 17,
      "font": "sans",
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "box": {
        "x": 70,
        "y": 225,
        "w": 240,
        "h": 85
      },
      "lines": [
        "n = 0",
        "Thông báo EMPTY"
      ],
      "size": 17,
      "font": "sans",
      "fill": "orangeSoft",
      "stroke": "inner"
    },
    {
      "box": {
        "x": 550,
        "y": 225,
        "w": 240,
        "h": 85
      },
      "lines": [
        "n > 0",
        "(double)sum / n"
      ],
      "size": 17,
      "font": "sans",
      "fill": "greenSoft",
      "stroke": "result"
    },
    {
      "arrow": {
        "from": [
          410,
          160
        ],
        "to": [
          210,
          220
        ]
      },
      "color": "inner"
    },
    {
      "arrow": {
        "from": [
          450,
          160
        ],
        "to": [
          650,
          220
        ]
      },
      "color": "result"
    }
  ]
};
