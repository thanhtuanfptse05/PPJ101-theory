module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 210,
  "alt": "Ngoại lệ đổi đường chạy",
  "items": [
    {
      "at": [
        430,
        28
      ],
      "text": "Ngoại lệ đổi đường chạy",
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
        "try: parse(\"x\")",
        "Phát sinh lỗi"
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
        "catch NumberFormat",
        "Báo dữ liệu sai"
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
        "Sau try/catch",
        "Tiếp tục theo thiết kế"
      ],
      "size": 17,
      "font": "sans",
      "fill": "greenSoft",
      "stroke": "result"
    }
  ]
};
