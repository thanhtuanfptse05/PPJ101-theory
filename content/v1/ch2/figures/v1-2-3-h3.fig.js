module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 400,
  "alt": "Lưu đồ quyết định hợp lệ",
  "items": [
    {
      "text": "Lưu đồ kiểm điểm",
      "at": [
        430,
        24
      ],
      "font": "sans",
      "size": 20
    },
    {
      "box": {
        "x": 335,
        "y": 55,
        "w": 190,
        "h": 44
      },
      "lines": [
        "Bắt đầu / đọc x"
      ],
      "rx": 22,
      "font": "sans",
      "size": 17,
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "arrow": {
        "from": [
          430,
          100
        ],
        "to": [
          430,
          125
        ]
      },
      "color": "muted"
    },
    {
      "polygon": [
        [
          430,
          126
        ],
        [
          555,
          180
        ],
        [
          430,
          234
        ],
        [
          305,
          180
        ]
      ],
      "fill": "orangeSoft",
      "color": "inner"
    },
    {
      "text": "0 ≤ x ≤ 10 ?",
      "at": [
        430,
        180
      ],
      "font": "sans",
      "size": 17
    },
    {
      "arrow": {
        "from": [
          305,
          180
        ],
        "to": [
          180,
          180
        ]
      },
      "label": "Sai",
      "color": "tangent"
    },
    {
      "box": {
        "x": 55,
        "y": 150,
        "w": 125,
        "h": 60
      },
      "lines": [
        "In INVALID"
      ],
      "font": "sans",
      "size": 16,
      "fill": "redSoft",
      "stroke": "tangent"
    },
    {
      "arrow": {
        "from": [
          555,
          180
        ],
        "to": [
          680,
          180
        ]
      },
      "label": "Đúng",
      "color": "result"
    },
    {
      "box": {
        "x": 680,
        "y": 150,
        "w": 125,
        "h": 60
      },
      "lines": [
        "Dùng điểm x"
      ],
      "font": "sans",
      "size": 16,
      "fill": "greenSoft",
      "stroke": "result"
    },
    {
      "arrow": {
        "from": [
          117,
          211
        ],
        "to": [
          335,
          320
        ]
      },
      "color": "muted"
    },
    {
      "arrow": {
        "from": [
          742,
          211
        ],
        "to": [
          525,
          320
        ]
      },
      "color": "muted"
    },
    {
      "box": {
        "x": 335,
        "y": 300,
        "w": 190,
        "h": 44
      },
      "lines": [
        "Kết thúc"
      ],
      "rx": 22,
      "font": "sans",
      "size": 17,
      "fill": "soft",
      "stroke": "muted"
    }
  ]
};
