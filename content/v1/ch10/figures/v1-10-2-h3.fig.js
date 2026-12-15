module.exports = {
  "type": "diagram",
  "width": 860,
  "height": 230,
  "alt": "Các tầng kiểm",
  "items": [
    {
      "at": [
        430,
        28
      ],
      "text": "Các tầng kiểm",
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
        "Unit",
        "classify(age)"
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
        "Integration",
        "parse → classify"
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
        "Console",
        "Input → toàn bộ output"
      ],
      "size": 17,
      "font": "sans",
      "fill": "greenSoft",
      "stroke": "result"
    }
  ]
};
