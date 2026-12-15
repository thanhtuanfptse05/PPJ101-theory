module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 340,
  "alt": "Phân hoạch tuổi",
  "items": [
    {
      "at": [
        430,
        28
      ],
      "text": "Phân hoạch tuổi",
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
        "Không hợp lệ",
        "age<0 hoặc age>120"
      ],
      "size": 17,
      "font": "sans",
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "box": {
        "x": 320,
        "y": 65,
        "w": 240,
        "h": 78
      },
      "lines": [
        "Chưa đủ tuổi",
        "0≤age<18"
      ],
      "size": 17,
      "font": "sans",
      "fill": "orangeSoft",
      "stroke": "inner"
    },
    {
      "box": {
        "x": 600,
        "y": 65,
        "w": 240,
        "h": 78
      },
      "lines": [
        "Đủ tuổi",
        "18≤age≤120"
      ],
      "size": 17,
      "font": "sans",
      "fill": "greenSoft",
      "stroke": "result"
    }
  ]
};
