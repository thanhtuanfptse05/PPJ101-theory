module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 210,
  "alt": "Coverage và đúng",
  "items": [
    {
      "at": [
        430,
        28
      ],
      "text": "Coverage và đúng",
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
        "Đã đi cả 2 nhánh",
        "Phủ nhánh"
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
        "Nhưng sai tại biên",
        "Vẫn có lỗi"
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
        "Thêm test độc lập",
        "Kiểm kết quả theo đặc tả"
      ],
      "size": 17,
      "font": "sans",
      "fill": "greenSoft",
      "stroke": "result"
    }
  ]
};
