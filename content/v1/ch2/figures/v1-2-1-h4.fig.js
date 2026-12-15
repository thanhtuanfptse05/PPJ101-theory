module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 385,
  "alt": "Tạo test độc lập",
  "items": [
    {
      "text": "Tạo test độc lập",
      "at": [
        430,
        24
      ],
      "font": "sans",
      "size": 20
    },
    {
      "box": {
        "x": 310,
        "y": 60,
        "w": 240,
        "h": 60
      },
      "lines": [
        "Input mẫu đã chọn"
      ],
      "font": "sans",
      "size": 17,
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "box": {
        "x": 55,
        "y": 170,
        "w": 310,
        "h": 70
      },
      "lines": [
        "Đặc tả + input",
        "Tính expected độc lập"
      ],
      "font": "sans",
      "size": 17,
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "box": {
        "x": 495,
        "y": 170,
        "w": 310,
        "h": 70
      },
      "lines": [
        "Mã thực thi + input",
        "Actual khi chạy"
      ],
      "font": "sans",
      "size": 17,
      "fill": "orangeSoft",
      "stroke": "inner"
    },
    {
      "arrow": {
        "from": [
          370,
          125
        ],
        "to": [
          210,
          165
        ]
      },
      "color": "muted"
    },
    {
      "arrow": {
        "from": [
          490,
          125
        ],
        "to": [
          650,
          165
        ]
      },
      "color": "muted"
    },
    {
      "arrow": {
        "from": [
          210,
          245
        ],
        "to": [
          375,
          285
        ]
      },
      "color": "muted"
    },
    {
      "arrow": {
        "from": [
          650,
          245
        ],
        "to": [
          485,
          285
        ]
      },
      "color": "muted"
    },
    {
      "box": {
        "x": 280,
        "y": 290,
        "w": 300,
        "h": 60
      },
      "lines": [
        "Đối chiếu expected / actual"
      ],
      "font": "sans",
      "size": 17,
      "fill": "greenSoft",
      "stroke": "result"
    }
  ]
};
