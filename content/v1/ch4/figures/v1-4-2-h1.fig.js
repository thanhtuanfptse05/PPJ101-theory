module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 380,
  "alt": "if-else: hai đường và hợp luồng",
  "items": [
    {
      "at": [
        430,
        25
      ],
      "text": "if-else: chọn đúng một nhánh",
      "font": "sans",
      "size": 20,
      "weight": 700
    },
    {
      "box": {
        "x": 305,
        "y": 60,
        "w": 250,
        "h": 65
      },
      "lines": [
        "Điều kiện P?"
      ],
      "font": "sans",
      "size": 17,
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "box": {
        "x": 90,
        "y": 190,
        "w": 250,
        "h": 65
      },
      "lines": [
        "Nhánh A"
      ],
      "font": "sans",
      "size": 17,
      "fill": "orangeSoft",
      "stroke": "inner"
    },
    {
      "box": {
        "x": 520,
        "y": 190,
        "w": 250,
        "h": 65
      },
      "lines": [
        "Nhánh B"
      ],
      "font": "sans",
      "size": 17,
      "fill": "purpleSoft",
      "stroke": "secant"
    },
    {
      "box": {
        "x": 305,
        "y": 300,
        "w": 250,
        "h": 55
      },
      "lines": [
        "Lệnh sau if"
      ],
      "font": "sans",
      "size": 17,
      "fill": "greenSoft",
      "stroke": "result"
    },
    {
      "arrow": {
        "from": [
          350,
          125
        ],
        "to": [
          215,
          185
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
          510,
          125
        ],
        "to": [
          645,
          185
        ]
      },
      "label": "false",
      "font": "sans",
      "size": 16,
      "color": "muted"
    },
    {
      "arrow": {
        "from": [
          215,
          255
        ],
        "to": [
          350,
          295
        ]
      },
      "font": "sans",
      "size": 16,
      "color": "muted"
    },
    {
      "arrow": {
        "from": [
          645,
          255
        ],
        "to": [
          510,
          295
        ]
      },
      "font": "sans",
      "size": 16,
      "color": "muted"
    }
  ]
};
