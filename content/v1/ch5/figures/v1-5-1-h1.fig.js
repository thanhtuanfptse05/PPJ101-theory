module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 390,
  "alt": "while: kiểm, thực hiện và quay lại",
  "items": [
    {
      "at": [
        430,
        25
      ],
      "text": "while: kiểm trước mỗi lượt",
      "font": "sans",
      "size": 20,
      "weight": 700
    },
    {
      "box": {
        "x": 280,
        "y": 65,
        "w": 250,
        "h": 60
      },
      "lines": [
        "Kiểm P?"
      ],
      "font": "sans",
      "size": 17,
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "box": {
        "x": 280,
        "y": 200,
        "w": 250,
        "h": 65
      },
      "lines": [
        "Thân và cập nhật"
      ],
      "font": "sans",
      "size": 17,
      "fill": "orangeSoft",
      "stroke": "inner"
    },
    {
      "box": {
        "x": 605,
        "y": 65,
        "w": 210,
        "h": 60
      },
      "lines": [
        "Sau vòng lặp"
      ],
      "font": "sans",
      "size": 17,
      "fill": "greenSoft",
      "stroke": "result"
    },
    {
      "arrow": {
        "from": [
          405,
          125
        ],
        "to": [
          405,
          195
        ]
      },
      "label": "true",
      "font": "sans",
      "size": 16,
      "color": "muted"
    },
    {
      "arrow": {
        "from": [
          530,
          95
        ],
        "to": [
          600,
          95
        ]
      },
      "label": "false",
      "font": "sans",
      "size": 16,
      "color": "muted"
    },
    {
      "polyline": [
        [
          280,
          233
        ],
        [
          150,
          233
        ],
        [
          150,
          95
        ],
        [
          275,
          95
        ]
      ],
      "color": "muted",
      "width": 2
    },
    {
      "arrow": {
        "from": [
          150,
          95
        ],
        "to": [
          275,
          95
        ]
      },
      "color": "muted"
    },
    {
      "at": [
        190,
        285
      ],
      "text": "Quay lại kiểm P",
      "font": "sans",
      "size": 16,
      "color": "muted"
    }
  ]
};
