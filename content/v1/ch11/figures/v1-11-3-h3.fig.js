module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 210,
  "alt": "Một phiếu lỗi hữu ích",
  "items": [
    {
      "at": [
        430,
        28
      ],
      "text": "Một phiếu lỗi hữu ích",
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
        "Input + expected",
        "Từ hợp đồng"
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
        "Actual + vị trí",
        "Vết / thông báo lỗi"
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
        "Fix + hồi quy",
        "Kết quả sau sửa"
      ],
      "size": 17,
      "font": "sans",
      "fill": "greenSoft",
      "stroke": "result"
    }
  ]
};
