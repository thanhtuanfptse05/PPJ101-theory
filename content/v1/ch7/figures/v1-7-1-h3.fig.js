module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 230,
  "alt": "Rỗng khác null",
  "items": [
    {
      "at": [
        430,
        28
      ],
      "text": "Rỗng khác null",
      "font": "sans",
      "size": 20,
      "weight": 700
    },
    {
      "box": {
        "x": 40,
        "y": 85,
        "w": 240,
        "h": 85
      },
      "lines": [
        "new int[0]",
        "Có đối tượng; length=0"
      ],
      "size": 17,
      "font": "sans",
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "box": {
        "x": 320,
        "y": 85,
        "w": 240,
        "h": 85
      },
      "lines": [
        "null",
        "Không có đối tượng"
      ],
      "size": 17,
      "font": "sans",
      "fill": "orangeSoft",
      "stroke": "inner"
    },
    {
      "box": {
        "x": 600,
        "y": 85,
        "w": 240,
        "h": 85
      },
      "lines": [
        "Hệ quả",
        "null.length gây lỗi"
      ],
      "size": 17,
      "font": "sans",
      "fill": "greenSoft",
      "stroke": "result"
    }
  ]
};
