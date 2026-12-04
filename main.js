/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/assets/style.css"
/*!********************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/assets/style.css ***!
  \********************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=Chewy&display=swap);\"]);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `:root {\r\n    --website-font: Chewy;\r\n    --autumn-auburn: #6f1d1b;\r\n    --autumn-tan: #bb9457;\r\n    --autumn-pine: #432818;\r\n    --autumn-brown: #99582a;\r\n    --autumn-beige: #ffe6a7;\r\n}\r\n\r\n* {\r\n    box-sizing: border-box;\r\n    margin: 0;\r\n    padding: 0;\r\n    font-family: Chewy, 'Times New Roman', Times, serif;\r\n}\r\n\r\nhtml {\r\n    width: 100%;\r\n    height: 100%;\r\n}\r\n\r\nbody {\r\n    display: flex;\r\n    flex-flow: column;\r\n    height: 100vh;\r\n}\r\n\r\nnav {\r\n    background-color: var(--autumn-pine);\r\n    padding: 0.5vw 1vh;\r\n    display: flex;\r\n    gap: 1vw;\r\n}\r\n\r\nnav > button {\r\n    background: none;\r\n    border: none;\r\n    font-size: larger;\r\n    color: var(--autumn-beige);\r\n}\r\n\r\nbutton:hover {\r\n    cursor: pointer;\r\n}\r\n\r\n#content {\r\n    display: grid;\r\n    width: 100%;\r\n    grid-template: repeat(2, auto) / repeat(2, 1fr);\r\n    flex: 1;\r\n}\r\n\r\n#content > img {\r\n    width: 100%;\r\n    height: 60vh;\r\n    grid-column: 1 / span 2;\r\n    object-fit: cover;\r\n    object-position: center;\r\n}\r\n\r\n#content > div {\r\n    padding: 2vw 4vh;\r\n    background-color: var(--autumn-tan);\r\n}\r\n\r\n.schedule {\r\n    width: 100%;\r\n    display: flex;\r\n    flex-flow: column wrap;\r\n    align-items: center;\r\n}\r\n\r\n.schedule > .hours {\r\n    margin: auto;\r\n}\r\n\r\n.hours > h2 {\r\n    text-align: center;\r\n}\r\n\r\n.menu {\r\n    display: flex;\r\n    flex-flow: column wrap;\r\n    gap: 1vh;\r\n}\r\n\r\n.breakfast-items,\r\n.lunch-items,\r\n.dinner-items {\r\n    display: grid;\r\n    gap: 0;\r\n    grid-template: 1fr / repeat(4, 1fr);\r\n}\r\n\r\n.breakfast-items > img,\r\n.lunch-items > img,\r\n.dinner-items > img {\r\n    width: 250px;\r\n    height: 250px;\r\n    object-fit: cover;\r\n}\r\n\r\n#reserve-button {\r\n    background-color: var(--autumn-auburn);\r\n    color: var(--autumn-beige);\r\n    padding: 20px;\r\n    border: 0;\r\n    border-radius: 9999px;\r\n}\r\n\r\nfooter {\r\n    background-color: var(--autumn-pine);\r\n    color: var(--autumn-beige);\r\n    padding: 1vw 2vh;\r\n    display: grid;\r\n    grid-template: repeat(2, 1fr) / .1fr 1fr;\r\n}\r\n\r\nfooter > h1 {\r\n    align-self: flex-end;\r\n}\r\n\r\n.logo {\r\n    background-color: white;\r\n    grid-row: 1 / span 2;\r\n    width: 90px;\r\n    height: 90px;\r\n    border: 2px solid black;\r\n    border-radius: 50%;\r\n    align-self: center;\r\n}\r\n\r\n/* About Section */\r\n#content > .about-kelisa {\r\n    grid-column: 2;\r\n    height: 100%;\r\n    grid-row: 1 / span 2;\r\n}\r\n\r\n.about-div {\r\n    grid-row: 1 / span 2;\r\n    display: flex;\r\n    flex-flow: column wrap;\r\n    justify-content: center;\r\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/style.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://top-restaurant-page/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://top-restaurant-page/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/assets/style.css"
/*!******************************!*\
  !*** ./src/assets/style.css ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../node_modules/css-loader/dist/cjs.js!./style.css */ \"./node_modules/css-loader/dist/cjs.js!./src/assets/style.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/style.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://top-restaurant-page/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://top-restaurant-page/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://top-restaurant-page/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://top-restaurant-page/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://top-restaurant-page/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://top-restaurant-page/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/assets/img/biryani-kambing.jpg"
/*!********************************************!*\
  !*** ./src/assets/img/biryani-kambing.jpg ***!
  \********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"caa1391485eed434993a.jpg\";\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/img/biryani-kambing.jpg?\n}");

/***/ },

/***/ "./src/assets/img/coca-cola.webp"
/*!***************************************!*\
  !*** ./src/assets/img/coca-cola.webp ***!
  \***************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"d3170e7b4f7f57bb27c8.webp\";\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/img/coca-cola.webp?\n}");

/***/ },

/***/ "./src/assets/img/honey-lemon-tea.jpg"
/*!********************************************!*\
  !*** ./src/assets/img/honey-lemon-tea.jpg ***!
  \********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"26dfbd0e7a7eb567fd48.jpg\";\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/img/honey-lemon-tea.jpg?\n}");

/***/ },

/***/ "./src/assets/img/ipoh-chicken-soup.jpg"
/*!**********************************************!*\
  !*** ./src/assets/img/ipoh-chicken-soup.jpg ***!
  \**********************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"e96bafa4c107920e6d1e.jpg\";\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/img/ipoh-chicken-soup.jpg?\n}");

/***/ },

/***/ "./src/assets/img/kaya-toast-and-eggs.webp"
/*!*************************************************!*\
  !*** ./src/assets/img/kaya-toast-and-eggs.webp ***!
  \*************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"862b5b154278144356b2.webp\";\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/img/kaya-toast-and-eggs.webp?\n}");

/***/ },

/***/ "./src/assets/img/kelisa-about.jpg"
/*!*****************************************!*\
  !*** ./src/assets/img/kelisa-about.jpg ***!
  \*****************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"614b96d3681659cc90b5.jpg\";\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/img/kelisa-about.jpg?\n}");

/***/ },

/***/ "./src/assets/img/kelisa.jpg"
/*!***********************************!*\
  !*** ./src/assets/img/kelisa.jpg ***!
  \***********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"9b463cdce9e60315fc9c.jpg\";\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/img/kelisa.jpg?\n}");

/***/ },

/***/ "./src/assets/img/kopi-ais.jpg"
/*!*************************************!*\
  !*** ./src/assets/img/kopi-ais.jpg ***!
  \*************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"0667dd14510aab8b776d.jpg\";\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/img/kopi-ais.jpg?\n}");

/***/ },

/***/ "./src/assets/img/milo-ais.jpg"
/*!*************************************!*\
  !*** ./src/assets/img/milo-ais.jpg ***!
  \*************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"2b01d400af8a83a0213a.jpg\";\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/img/milo-ais.jpg?\n}");

/***/ },

/***/ "./src/assets/img/pu-erh-tea.webp"
/*!****************************************!*\
  !*** ./src/assets/img/pu-erh-tea.webp ***!
  \****************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"d9bbd68ba56ee6c45e1f.webp\";\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/img/pu-erh-tea.webp?\n}");

/***/ },

/***/ "./src/assets/img/rendang-daging.jpg"
/*!*******************************************!*\
  !*** ./src/assets/img/rendang-daging.jpg ***!
  \*******************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"d5b11d8f627edca54924.jpg\";\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/img/rendang-daging.jpg?\n}");

/***/ },

/***/ "./src/assets/img/roti-canai.jpg"
/*!***************************************!*\
  !*** ./src/assets/img/roti-canai.jpg ***!
  \***************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"93ecab29e4972363ee25.jpg\";\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/img/roti-canai.jpg?\n}");

/***/ },

/***/ "./src/assets/img/sub-kambing.jpg"
/*!****************************************!*\
  !*** ./src/assets/img/sub-kambing.jpg ***!
  \****************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"b70747220404d193c6b7.jpg\";\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/img/sub-kambing.jpg?\n}");

/***/ },

/***/ "./src/assets/img/teh-masala.JPG"
/*!***************************************!*\
  !*** ./src/assets/img/teh-masala.JPG ***!
  \***************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"5ce3b3a9dcbd246c9d04.JPG\";\n\n//# sourceURL=webpack://top-restaurant-page/./src/assets/img/teh-masala.JPG?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _assets_style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./assets/style.css */ \"./src/assets/style.css\");\n/* harmony import */ var _modules_about_content_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/about-content.js */ \"./src/modules/about-content.js\");\n/* harmony import */ var _assets_img_kelisa_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./assets/img/kelisa.jpg */ \"./src/assets/img/kelisa.jpg\");\n/* harmony import */ var _assets_img_kaya_toast_and_eggs_webp__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./assets/img/kaya-toast-and-eggs.webp */ \"./src/assets/img/kaya-toast-and-eggs.webp\");\n/* harmony import */ var _assets_img_roti_canai_jpg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./assets/img/roti-canai.jpg */ \"./src/assets/img/roti-canai.jpg\");\n/* harmony import */ var _assets_img_kopi_ais_jpg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./assets/img/kopi-ais.jpg */ \"./src/assets/img/kopi-ais.jpg\");\n/* harmony import */ var _assets_img_milo_ais_jpg__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./assets/img/milo-ais.jpg */ \"./src/assets/img/milo-ais.jpg\");\n/* harmony import */ var _assets_img_rendang_daging_jpg__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./assets/img/rendang-daging.jpg */ \"./src/assets/img/rendang-daging.jpg\");\n/* harmony import */ var _assets_img_biryani_kambing_jpg__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./assets/img/biryani-kambing.jpg */ \"./src/assets/img/biryani-kambing.jpg\");\n/* harmony import */ var _assets_img_teh_masala_JPG__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./assets/img/teh-masala.JPG */ \"./src/assets/img/teh-masala.JPG\");\n/* harmony import */ var _assets_img_pu_erh_tea_webp__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./assets/img/pu-erh-tea.webp */ \"./src/assets/img/pu-erh-tea.webp\");\n/* harmony import */ var _assets_img_sub_kambing_jpg__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./assets/img/sub-kambing.jpg */ \"./src/assets/img/sub-kambing.jpg\");\n/* harmony import */ var _assets_img_ipoh_chicken_soup_jpg__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./assets/img/ipoh-chicken-soup.jpg */ \"./src/assets/img/ipoh-chicken-soup.jpg\");\n/* harmony import */ var _assets_img_honey_lemon_tea_jpg__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./assets/img/honey-lemon-tea.jpg */ \"./src/assets/img/honey-lemon-tea.jpg\");\n/* harmony import */ var _assets_img_coca_cola_webp__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./assets/img/coca-cola.webp */ \"./src/assets/img/coca-cola.webp\");\n/* harmony import */ var _assets_img_kelisa_about_jpg__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./assets/img/kelisa-about.jpg */ \"./src/assets/img/kelisa-about.jpg\");\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\nclass Index {\r\n  constructor(contentDiv) {\r\n    this.homePageContent = contentDiv;\r\n    this.pageTab = \"home\";\r\n  }\r\n\r\n  navigateToTab(tab) {\r\n    if (tab === \"home\") {\r\n      this.loadHomePage();\r\n    } else {\r\n      this.loadAboutPage();\r\n    }\r\n  }\r\n\r\n  setHomePageImage() {\r\n    const homePageImage = document.createElement(\"img\");\r\n    homePageImage.src = _assets_img_kelisa_jpg__WEBPACK_IMPORTED_MODULE_2__;\r\n    homePageImage.title = \"Picture of a Kelisa\";\r\n    homePageImage.alt = \"Picture of a Kelisa;\"\r\n\r\n    this.homePageContent.appendChild(homePageImage);\r\n  }\r\n\r\n  createMenuSection(className, headerText, items) {\r\n    const sectionDiv = document.createElement(\"div\");\r\n    sectionDiv.classList.add(className);\r\n\r\n    const header = document.createElement(\"h1\");\r\n    header.textContent = headerText;\r\n\r\n    const itemsDiv = document.createElement(\"div\");\r\n    itemsDiv.classList.add(`${className}-items`);\r\n\r\n    const fragment = document.createDocumentFragment();\r\n    items.forEach(\r\n      item => {\r\n        const itemImage = document.createElement(\"img\");\r\n        itemImage.src = item.source;\r\n        itemImage.title = `Picture of ${item.name}`;\r\n        itemImage.alt = `Picture of ${item.name}`;\r\n\r\n        fragment.appendChild(itemImage);\r\n      }\r\n    )\r\n    itemsDiv.appendChild(fragment);\r\n\r\n    sectionDiv.appendChild(header);\r\n    sectionDiv.appendChild(itemsDiv);\r\n\r\n    return sectionDiv;\r\n  }\r\n\r\n  setMenu() {\r\n    const menuDiv = document.createElement(\"div\");\r\n    menuDiv.classList.add(\"menu\");\r\n\r\n    const breakfastItems = [\r\n      { source: _assets_img_kaya_toast_and_eggs_webp__WEBPACK_IMPORTED_MODULE_3__, name: \"Kaya Toast with Half Boiled Eggs\" },\r\n      { source: _assets_img_roti_canai_jpg__WEBPACK_IMPORTED_MODULE_4__, name: \"Roti Canai\" },\r\n      { source: _assets_img_kopi_ais_jpg__WEBPACK_IMPORTED_MODULE_5__, name: \"Kopi Ais\" },\r\n      { source: _assets_img_milo_ais_jpg__WEBPACK_IMPORTED_MODULE_6__, name: \"Milo Ais\" }\r\n    ];\r\n\r\n    const lunchItems = [\r\n      { source: _assets_img_rendang_daging_jpg__WEBPACK_IMPORTED_MODULE_7__, name: \"Rice with Daging Rendang\" },\r\n      { source: _assets_img_biryani_kambing_jpg__WEBPACK_IMPORTED_MODULE_8__, name: \"Lamb Briyani\" },\r\n      { source: _assets_img_teh_masala_JPG__WEBPACK_IMPORTED_MODULE_9__, name: \"Chai Masala\" },\r\n      { source: _assets_img_pu_erh_tea_webp__WEBPACK_IMPORTED_MODULE_10__, name: \"Chinese Tea\" }\r\n    ];\r\n\r\n    const dinnerItems = [\r\n      { source: _assets_img_sub_kambing_jpg__WEBPACK_IMPORTED_MODULE_11__, name: \"Sup Kambing\" },\r\n      { source: _assets_img_ipoh_chicken_soup_jpg__WEBPACK_IMPORTED_MODULE_12__, name: \"Ipoh Chicken Soup Noodles\" },\r\n      { source: _assets_img_honey_lemon_tea_jpg__WEBPACK_IMPORTED_MODULE_13__, name: \"Honey Lemon Tea\" },\r\n      { source: _assets_img_coca_cola_webp__WEBPACK_IMPORTED_MODULE_14__, name: \"Coca-Cola\" }\r\n    ];\r\n\r\n    const breakfastDiv = this.createMenuSection(\"breakfast\", \"Breakfast\", breakfastItems);\r\n    const lunchDiv = this.createMenuSection(\"lunch\", \"Lunch\", lunchItems);\r\n    const dinnerDiv = this.createMenuSection(\"dinner\", \"Dinner\", dinnerItems);\r\n\r\n    let menuChildren = [breakfastDiv, lunchDiv, dinnerDiv]\r\n    const fragment = document.createDocumentFragment();\r\n    menuChildren.forEach(\r\n      child => {\r\n        fragment.appendChild(child);\r\n      }\r\n    )\r\n    menuDiv.appendChild(fragment);\r\n\r\n    this.homePageContent.appendChild(menuDiv);\r\n  }\r\n\r\n  setScehdule() {\r\n    const scheduleDiv = document.createElement(\"div\");\r\n    scheduleDiv.classList.add(\"schedule\");\r\n\r\n    const header = document.createElement(\"h1\");\r\n    header.textContent = \"Operating Hours\";\r\n\r\n    const hoursDiv = document.createElement(\"div\");\r\n    hoursDiv.classList.add(\"hours\");\r\n    \r\n    const everydayHeader = document.createElement(\"h2\");\r\n    everydayHeader.textContent = \"Everyday\"\r\n\r\n    const breakfastPara = document.createElement(\"p\");\r\n    breakfastPara.textContent = \"Breakfast: 9:00AM - 11:00AM\";\r\n\r\n    const lunchPara = document.createElement(\"p\");\r\n    lunchPara.textContent = \"Lunch: 11:00AM - 5:00PM\";\r\n\r\n    const dinnerPara = document.createElement(\"p\");\r\n    dinnerPara.textContent = \"Dinner: 5:00PM - 9:00PM\";\r\n\r\n    const reserveButton = document.createElement(\"button\");\r\n    reserveButton.id = \"reserve-button\";\r\n    reserveButton.textContent = \"Make a Reservation\";\r\n\r\n    let hoursChildren = [everydayHeader, breakfastPara, lunchPara, dinnerPara]\r\n    const fragment = document.createDocumentFragment();\r\n    hoursChildren.forEach(\r\n      child => {\r\n        fragment.appendChild(child);\r\n      }\r\n    )\r\n    hoursDiv.appendChild(fragment);\r\n\r\n    scheduleDiv.appendChild(header);\r\n    scheduleDiv.appendChild(hoursDiv);\r\n    scheduleDiv.appendChild(reserveButton);\r\n\r\n    this.homePageContent.appendChild(scheduleDiv);\r\n  }\r\n\r\n  loadHomePage() {\r\n    this.homePageContent.innerHTML = \"\";\r\n    this.setHomePageImage();\r\n    this.setMenu();\r\n    this.setScehdule();\r\n  }\r\n\r\n  loadAboutPage() {\r\n    this.homePageContent.innerHTML = \"\";\r\n    _modules_about_content_js__WEBPACK_IMPORTED_MODULE_1__.aboutPage.setAbout();\r\n\r\n    const imageNode = document.createElement(\"img\");\r\n    imageNode.src = _assets_img_kelisa_about_jpg__WEBPACK_IMPORTED_MODULE_15__;\r\n    imageNode.classList.add(\"about-kelisa\");\r\n    this.homePageContent.appendChild(imageNode);\r\n  }\r\n}\r\n\r\nvar index = new Index(document.getElementById(\"content\"));\r\nindex.loadHomePage();\r\ndocument.querySelector(\".home-tab\").addEventListener(\"click\", () => index.navigateToTab(\"home\"));\r\ndocument.querySelector(\".about-tab\").addEventListener(\"click\", () => index.navigateToTab(\"about\"));\n\n//# sourceURL=webpack://top-restaurant-page/./src/index.js?\n}");

/***/ },

/***/ "./src/modules/about-content.js"
/*!**************************************!*\
  !*** ./src/modules/about-content.js ***!
  \**************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   aboutPage: () => (/* binding */ aboutPage)\n/* harmony export */ });\nclass AboutPage {\r\n  constructor(contentDiv) {\r\n    this.aboutPageContent = contentDiv;\r\n  }\r\n\r\n  setAbout() {\r\n    const aboutDiv = document.createElement(\"div\");\r\n    aboutDiv.classList.add(\"about-div\");\r\n\r\n    const header = document.createElement(\"h1\");\r\n    header.textContent = \"About Us\"\r\n    const para = document.createElement(\"p\");\r\n    para.textContent = \"Kelisa’s is the world’s leading quick service restaurant chain with more than 36,000 restaurants worldwide, serving more than 70 million customers daily in over 100 countries. In Malaysia, Kelisa's serves over 13.5 million customers a month in more than 370 restaurants nationwide. Kelisa's employs more than 15,000 Malaysians in its restaurants across the country, providing career, training and development opportunities.\"\r\n\r\n    aboutDiv.appendChild(header);\r\n    aboutDiv.appendChild(para);\r\n\r\n    this.aboutPageContent.appendChild(aboutDiv);\r\n  }\r\n\r\n}\r\n\r\nconst aboutPage = new AboutPage(document.getElementById(\"content\"));\n\n//# sourceURL=webpack://top-restaurant-page/./src/modules/about-content.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		let scriptUrl;
/******/ 		if (typeof document !== "undefined") {
/******/ 			const currentScript = document.currentScript;
/******/ 			if (!currentScript || /^script$/i.test(currentScript.tagName)) {
/******/ 				scriptUrl = currentScript?.src;
/******/ 				if (!scriptUrl) {
/******/ 					const scripts = document.getElementsByTagName("script");
/******/ 					let i = scripts.length;
/******/ 					while (i && (!scriptUrl || !/^https?:/.test(scriptUrl))) scriptUrl = scripts[--i].src;
/******/ 				}
/******/ 			}
/******/ 		} else if (typeof importScripts !== "undefined") scriptUrl = location + "";
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	__webpack_require__.nc = undefined;
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;