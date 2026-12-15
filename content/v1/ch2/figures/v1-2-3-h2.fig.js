module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 410,
  "alt": "Một lượt của vòng lặp",
  "items": [
    {
      "text": "Lưu đồ vòng lặp kiểm trước",
      "at": [
        430,
        24
      ],
      "font": "sans",
      "size": 20
    },
    {
      "box": {
        "x": 340,
        "y": 55,
        "w": 180,
        "h": 45
      },
      "lines": [
        "Khởi tạo"
      ],
      "font": "sans",
      "size": 17,
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "arrow": {
        "from": [
          430,
          102
        ],
        "to": [
          430,
          122
        ]
      },
      "color": "muted"
    },
    {
      "polygon": [
        [
          430,
          125
        ],
        [
          540,
          180
        ],
        [
          430,
          235
        ],
        [
          320,
          180
        ]
      ],
      "fill": "orangeSoft",
      "color": "inner"
    },
    {
      "text": "Điều kiện?",
      "at": [
        430,
        180
      ],
      "font": "sans",
      "size": 18
    },
    {
      "arrow": {
        "from": [
          540,
          180
        ],
        "to": [
          645,
          180
        ]
      },
      "color": "muted",
      "label": "Đúng"
    },
    {
      "box": {
        "x": 650,
        "y": 152,
        "w": 160,
        "h": 56
      },
      "lines": [
        "Thực hiện thân"
      ],
      "font": "sans",
      "size": 17,
      "fill": "greenSoft",
      "stroke": "result"
    },
    {
      "arrow": {
        "from": [
          730,
          212
        ],
        "to": [
          730,
          265
        ]
      },
      "color": "muted"
    },
    {
      "box": {
        "x": 650,
        "y": 270,
        "w": 160,
        "h": 55
      },
      "lines": [
        "Cập nhật"
      ],
      "font": "sans",
      "size": 17,
      "fill": "purpleSoft",
      "stroke": "secant"
    },
    {
      "arrow": {
        "from": [
          430,
          239
        ],
        "to": [
          430,
          265
        ]
      },
      "color": "muted",
      "label": "Sai"
    },
    {
      "box": {
        "x": 350,
        "y": 270,
        "w": 160,
        "h": 55
      },
      "lines": [
        "Kết thúc"
      ],
      "font": "sans",
      "size": 17,
      "fill": "soft",
      "stroke": "muted"
    },
    {
      "polyline": [
        [
          730,
          330
        ],
        [
          730,
          365
        ],
        [
          230,
          365
        ],
        [
          230,
          180
        ]
      ],
      "color": "muted"
    },
    {
      "arrow": {
        "from": [
          230,
          180
        ],
        "to": [
          315,
          180
        ]
      },
      "color": "muted"
    }
  ]
};
