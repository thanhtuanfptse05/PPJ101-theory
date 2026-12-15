module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 230,
  "alt": "Miền số vé",
  "items": [
    {
      "text": "Miền số vé",
      "at": [
        430,
        28
      ],
      "font": "sans",
      "size": 20
    },
    {
      "box": {
        "x": 40,
        "y": 85,
        "w": 240,
        "h": 85
      },
      "lines": [
        "n<0",
        "Không hợp lệ"
      ],
      "font": "sans",
      "size": 17,
      "fill": "redSoft",
      "stroke": "tangent"
    },
    {
      "box": {
        "x": 320,
        "y": 85,
        "w": 240,
        "h": 85
      },
      "lines": [
        "n=0",
        "Biên hợp lệ"
      ],
      "font": "sans",
      "size": 17,
      "fill": "blueSoft",
      "stroke": "outer"
    },
    {
      "box": {
        "x": 600,
        "y": 85,
        "w": 240,
        "h": 85
      },
      "lines": [
        "n>0",
        "Hợp lệ thường"
      ],
      "font": "sans",
      "size": 17,
      "fill": "greenSoft",
      "stroke": "result"
    }
  ]
};
