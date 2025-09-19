"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _styledComponents = require("styled-components");

function _templateObject() {
  var data = _taggedTemplateLiteral(["\n  body {\n    background: linear-gradient(to right, #4c1d95, #1e3a8a, #1e40af);\n    color: white;\n    font-family: 'Inter', sans-serif;\n    min-height: 100vh;\n    margin: 0;\n    padding: 0;\n  }\n\n  ::-webkit-scrollbar {\n    width: 8px;\n  }\n  ::-webkit-scrollbar-thumb {\n    background: linear-gradient(180deg, #9333ea, #3b82f6);\n    border-radius: 10px;\n  }\n"]);

  _templateObject = function _templateObject() {
    return data;
  };

  return data;
}

function _taggedTemplateLiteral(strings, raw) { if (!raw) { raw = strings.slice(0); } return Object.freeze(Object.defineProperties(strings, { raw: { value: Object.freeze(raw) } })); }

var GlobalStyle = (0, _styledComponents.createGlobalStyle)(_templateObject());
var _default = GlobalStyle;
exports["default"] = _default;
//# sourceMappingURL=GlobalStyle.dev.js.map
