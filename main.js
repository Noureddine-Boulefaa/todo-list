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

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css"
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `/* src/style.css */\nbody {\n    margin: 0;\n    font-family: sans-serif;\n    background-color: #f3f4f6;\n    color: #1f2937;\n    direction: ltr; /* Ensure full LTR structure */\n}\n\n#app-container {\n    display: flex;\n    height: 100vh;\n    overflow: hidden;\n}\n\n#sidebar {\n    width: 250px;\n    background-color: #1e293b;\n    color: white;\n    padding: 20px;\n    display: flex;\n    flex-direction: column;\n    justify-content: space-between;\n}\n\n#projects-list {\n    list-style: none;\n    padding: 0;\n    margin: 0;\n}\n\n#projects-list li {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding: 10px;\n    border-radius: 4px;\n    cursor: pointer;\n    transition: background 0.2s;\n}\n\n#projects-list li:hover {\n    background-color: #334155;\n}\n\n#main-content {\n    flex: 1;\n    padding: 40px;\n    display: flex;\n    flex-direction: column;\n    overflow-y: auto;\n}\n\n#todos-container {\n    display: flex;\n    flex-direction: column;\n    gap: 12px;\n}\n\n/* Custom Todo Cards Stylesheets */\n.todo-card {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding: 16px;\n    border-radius: 8px;\n    border-left: 5px solid #e5e7eb;\n    background-color: white;\n    box-shadow: 0 1px 3px rgba(0,0,0,0.1);\n    transition: all 0.2s;\n}\n\n.todo-card.priority-high {\n    background-color: #fef2f2;\n    border-left-color: #ef4444;\n    color: #991b1b;\n}\n\n.todo-card.priority-medium {\n    background-color: #fffbeb;\n    border-left-color: #f59e0b;\n    color: #92400e;\n}\n\n.todo-card.priority-low {\n    background-color: #f0fdf4;\n    border-left-color: #22c55e;\n    color: #166534;\n}\n\n/* Rule Override: Strikethrough and Light Gray for completed items */\n.todo-card.completed {\n    background-color: #e5e7eb !important;\n    border-left-color: #9ca3af !important;\n    color: #9ca3af !important;\n    text-decoration: line-through;\n    opacity: 0.75;\n}\n\n#open-add-todo-modal {\n    margin-top: 20px;\n    background-color: #059669;\n    color: white;\n    padding: 10px 20px;\n    border: none;\n    border-radius: 6px;\n    cursor: pointer;\n    font-weight: bold;\n    width: fit-content;\n}\n\n/* --- Modal Window Stylesheets --- */\n.modal-overlay {\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100vw;\n    height: 100vh;\n    background-color: rgba(0, 0, 0, 0.5);\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    z-index: 1000;\n}\n\n.modal-content {\n    background-color: white;\n    padding: 25px;\n    border-radius: 8px;\n    width: 400px;\n    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);\n}\n\n.modal-content h2 {\n    margin-top: 0;\n    color: #1e293b;\n}\n\n#todo-form {\n    display: flex;\n    flex-direction: column;\n    gap: 12px;\n}\n\n#todo-form label {\n    font-weight: bold;\n    font-size: 0.9rem;\n    color: #4b5563;\n}\n\n#todo-form input, #todo-form textarea, #todo-form select {\n    padding: 8px;\n    border: 1px solid #d1d5db;\n    border-radius: 4px;\n    font-family: sans-serif;\n}\n\n.modal-actions {\n    display: flex;\n    justify-content: flex-end;\n    gap: 10px;\n    margin-top: 10px;\n}\n\n#close-modal-btn {\n    background-color: #9ca3af;\n    color: white;\n    border: none;\n    padding: 8px 16px;\n    border-radius: 4px;\n    cursor: pointer;\n}\n\n#save-todo-btn {\n    background-color: #059669;\n    color: white;\n    border: none;\n    padding: 8px 16px;\n    border-radius: 4px;\n    cursor: pointer;\n    font-weight: bold;\n}\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://todo-list/./src/style.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://todo-list/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://todo-list/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/style.css"
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ \"./node_modules/css-loader/dist/cjs.js!./src/style.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://todo-list/./src/style.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://todo-list/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/DOMController.js"
/*!******************************!*\
  !*** ./src/DOMController.js ***!
  \******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   DOMController: () => (/* binding */ DOMController)\n/* harmony export */ });\n/* harmony import */ var _index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index.js */ \"./src/index.js\");\n/* harmony import */ var _PubSub_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./PubSub.js */ \"./src/PubSub.js\");\n// src/DOMController.js\n\n\n\nconst DOMController = {\n    init() {\n        this.renderProjects();\n        this.renderTodos(); \n        this.setupEventListeners();\n    },\n\n    renderProjects() {\n        const projectsListEl = document.getElementById(\"projects-list\");\n        if (!projectsListEl) return;\n        \n        projectsListEl.innerHTML = \"\"; \n\n        _index_js__WEBPACK_IMPORTED_MODULE_0__.projects.forEach(project => {\n            const li = document.createElement(\"li\");\n            li.setAttribute(\"data-id\", project.id);\n            \n            if (project.id === _index_js__WEBPACK_IMPORTED_MODULE_0__.activeProjectId) {\n                li.style.backgroundColor = \"#334155\";\n                li.style.fontWeight = \"bold\";\n            }\n            \n            const nameSpan = document.createElement(\"span\");\n            nameSpan.textContent = project.name;\n            li.appendChild(nameSpan);\n            \n            // Action controls container block\n            const actionsDiv = document.createElement(\"div\");\n            actionsDiv.style.display = \"flex\";\n            actionsDiv.style.gap = \"8px\";\n\n            const editBtn = document.createElement(\"button\");\n            editBtn.textContent = \"✏️\";\n            editBtn.className = \"edit-project-btn\";\n            editBtn.style.background = \"none\"; editBtn.style.border = \"none\"; editBtn.style.cursor = \"pointer\";\n\n            const deleteBtn = document.createElement(\"button\");\n            deleteBtn.textContent = \"❌\";\n            deleteBtn.className = \"delete-project-btn\";\n            deleteBtn.style.background = \"none\"; deleteBtn.style.border = \"none\"; deleteBtn.style.cursor = \"pointer\";\n            \n            actionsDiv.appendChild(editBtn);\n            actionsDiv.appendChild(deleteBtn);\n            li.appendChild(actionsDiv);\n            projectsListEl.appendChild(li);\n        });\n    },\n\n    renderTodos() {\n        const todosContainer = document.getElementById(\"todos-container\");\n        if (!todosContainer) return;\n        \n        todosContainer.innerHTML = \"\"; \n\n        const currentProject = _index_js__WEBPACK_IMPORTED_MODULE_0__.projects.find(p => p.id === _index_js__WEBPACK_IMPORTED_MODULE_0__.activeProjectId);\n        if (!currentProject) {\n            document.getElementById(\"current-project-title\").textContent = \"No Active Project\";\n            return;\n        }\n\n        document.getElementById(\"current-project-title\").textContent = currentProject.name;\n\n        currentProject.Todos.forEach(todo => {\n            const todoDiv = document.createElement(\"div\");\n            todoDiv.classList.add(\"todo-card\");\n\n            if (todo.isComplete) {\n                todoDiv.classList.add(\"completed\"); \n            } else {\n                todoDiv.classList.add(`priority-${todo.priority.toLowerCase()}`);\n            }\n\n            todoDiv.setAttribute(\"data-id\", todo.id);\n\n            todoDiv.innerHTML = `\n                <div style=\"display: flex; align-items: center; gap: 15px;\">\n                    <input type=\"checkbox\" ${todo.isComplete ? \"checked\" : \"\"} class=\"todo-checkbox\" style=\"cursor: pointer;\">\n                    <div>\n                        <h3 style=\"margin: 0; font-size: 1.1rem;\">${todo.title}</h3>\n                        <p style=\"margin: 5px 0 0 0; font-size: 0.85rem; opacity: 0.8;\">${todo.description}</p>\n                    </div>\n                </div>\n                <div style=\"display: flex; align-items: center; gap: 15px;\">\n                    <span style=\"font-family: monospace; font-size: 0.9rem;\">${todo.dueDate}</span>\n                    <button class=\"edit-todo-btn\" style=\"background: none; border: none; cursor: pointer; font-size: 1.1rem;\">✏️</button>\n                    <button class=\"delete-todo-btn\" style=\"background: none; border: none; cursor: pointer; font-size: 1.1rem;\">🗑️</button>\n                </div>\n            `;\n\n            todosContainer.appendChild(todoDiv);\n        });\n    },\n\n    setupEventListeners() {\n        const addProjectBtn = document.getElementById(\"add-project-btn\");\n        const newProjectInput = document.getElementById(\"new-project-input\");\n        const todosContainer = document.getElementById(\"todos-container\");\n        const projectsList = document.getElementById(\"projects-list\");\n        \n        const openAddTodoModalBtn = document.getElementById(\"open-add-todo-modal\");\n        const todoModal = document.getElementById(\"todo-modal\");\n        const closeModalBtn = document.getElementById(\"close-modal-btn\");\n        const todoForm = document.getElementById(\"todo-form\");\n        const modalTitle = todoModal ? todoModal.querySelector(\"h2\") : null;\n        const saveTodoBtn = document.getElementById(\"save-todo-btn\");\n\n        // 1. Create Project\n        if (addProjectBtn && newProjectInput) {\n            addProjectBtn.addEventListener(\"click\", () => {\n                const name = newProjectInput.value.trim();\n                if (name) {\n                    _PubSub_js__WEBPACK_IMPORTED_MODULE_1__.PubSub.publish(\"ui-addProject\", name);\n                    newProjectInput.value = \"\"; \n                }\n            });\n        }\n\n        // 2. Project List Delegation (Switch, Delete, and Edit Title)\n        if (projectsList) {\n            projectsList.addEventListener(\"click\", (e) => {\n                const li = e.target.closest(\"li\");\n                if (!li) return; \n                const projectId = li.getAttribute(\"data-id\");\n\n                if (e.target.classList.contains(\"delete-project-btn\")) {\n                    _PubSub_js__WEBPACK_IMPORTED_MODULE_1__.PubSub.publish(\"ui-deleteProject\", projectId);\n                } else if (e.target.classList.contains(\"edit-project-btn\")) {\n                    // Prompt native dialogue shortcut to rename target project item safely\n                    const oldName = li.querySelector(\"span\").textContent;\n                    const newName = prompt(\"Rename Project Title:\", oldName);\n                    if (newName && newName.trim()) {\n                        _PubSub_js__WEBPACK_IMPORTED_MODULE_1__.PubSub.publish(\"ui-updateProject\", { projectId, newName: newName.trim() });\n                    }\n                } else {\n                    _PubSub_js__WEBPACK_IMPORTED_MODULE_1__.PubSub.publish(\"ui-selectProject\", projectId);\n                }\n            });\n        }\n\n        // 3. Core Todo Container Delegation (Toggle Status, Delete, and Edit Todo)\n        if (todosContainer) {\n            todosContainer.addEventListener(\"click\", (e) => {\n                const todoCard = e.target.closest(\".todo-card\");\n                if (!todoCard) return;\n                const todoId = todoCard.getAttribute(\"data-id\");\n\n                if (e.target.classList.contains(\"todo-checkbox\")) {\n                    _PubSub_js__WEBPACK_IMPORTED_MODULE_1__.PubSub.publish(\"ui-toggleTodoStatus\", todoId);\n                }\n\n                if (e.target.classList.contains(\"delete-todo-btn\")) {\n                    _PubSub_js__WEBPACK_IMPORTED_MODULE_1__.PubSub.publish(\"ui-deleteTodo\", todoId);\n                }\n\n                // 💡 Extract internal variables back into the open form inputs fields\n                if (e.target.classList.contains(\"edit-todo-btn\")) {\n                    const currentProject = _index_js__WEBPACK_IMPORTED_MODULE_0__.projects.find(p => p.id === _index_js__WEBPACK_IMPORTED_MODULE_0__.activeProjectId);\n                    const todoToEdit = currentProject?.Todos.find(t => t.id === todoId);\n\n                    if (todoToEdit) {\n                        _PubSub_js__WEBPACK_IMPORTED_MODULE_1__.PubSub.publish(\"ui-setEditTodoId\", todoId); // Tell logic layer we are editing\n\n                        // Populate input values\n                        document.getElementById(\"todo-title\").value = todoToEdit.title;\n                        document.getElementById(\"todo-desc\").value = todoToEdit.description;\n                        document.getElementById(\"todo-date\").value = todoToEdit.dueDate === \"No Date\" ? \"\" : todoToEdit.dueDate;\n                        document.getElementById(\"todo-priority\").value = todoToEdit.priority;\n\n                        // Switch Modal interface appearance text configurations\n                        modalTitle.textContent = \"Edit Task Details\";\n                        saveTodoBtn.textContent = \"Update Task\";\n                        todoModal.style.display = \"flex\";\n                    }\n                }\n            });\n        }\n\n        // 4. Modal Open/Close handling reset configurations\n        if (openAddTodoModalBtn && todoModal && closeModalBtn) {\n            openAddTodoModalBtn.addEventListener(\"click\", () => {\n                _PubSub_js__WEBPACK_IMPORTED_MODULE_1__.PubSub.publish(\"ui-setEditTodoId\", null); // Confirm structural execution mode is CREATE\n                modalTitle.textContent = \"Create New Task\";\n                saveTodoBtn.textContent = \"Add Task\";\n                todoModal.style.display = \"flex\";\n            });\n\n            closeModalBtn.addEventListener(\"click\", () => {\n                todoModal.style.display = \"none\";\n                todoForm.reset();\n            });\n        }\n\n        // 5. Submit Handle\n        if (todoForm) {\n            todoForm.addEventListener(\"submit\", (e) => {\n                e.preventDefault();\n                const title = document.getElementById(\"todo-title\").value.trim();\n                const description = document.getElementById(\"todo-desc\").value.trim();\n                const dueDate = document.getElementById(\"todo-date\").value || \"No Date\";\n                const priority = document.getElementById(\"todo-priority\").value;\n\n                if (title) {\n                    _PubSub_js__WEBPACK_IMPORTED_MODULE_1__.PubSub.publish(\"ui-addTodo\", { title, description, dueDate, priority });\n                    todoModal.style.display = \"none\";\n                    todoForm.reset();\n                }\n            });\n        }\n    }\n};\n\n//# sourceURL=webpack://todo-list/./src/DOMController.js?\n}");

/***/ },

/***/ "./src/Project.js"
/*!************************!*\
  !*** ./src/Project.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Project: () => (/* binding */ Project)\n/* harmony export */ });\n// src/Project.js\nclass Project {\n    constructor(name) {\n        this.id = Date.now().toString() + Math.random().toString(36).substr(2, 5);\n        this.name = name;\n        this.Todos = []; \n    }\n\n    addTodo(todo) {\n        this.Todos.push(todo);\n    }\n\n    deleteTodoById(todoId) {\n        this.Todos = this.Todos.filter(todo => todo.id !== todoId);\n    }\n\n    toggleTodoStatus(todoId) {\n        const todo = this.Todos.find(t => t.id === todoId);\n        if (todo) {\n            todo.isComplete = !todo.isComplete;\n            console.log(`🎯 Todo [${todo.title}]: completion status toggled to ${todo.isComplete}`);\n        }\n    }\n\n    updateTodoParams(todoId, updatedData) {\n        const todo = this.Todos.find(t => t.id === todoId);\n        if (todo) {\n            if (updatedData.title !== undefined) todo.title = updatedData.title;\n            if (updatedData.description !== undefined) todo.description = updatedData.description;\n            if (updatedData.dueDate !== undefined) todo.dueDate = updatedData.dueDate;\n            if (updatedData.priority !== undefined) todo.priority = updatedData.priority;\n        }\n    }\n}\n\n//# sourceURL=webpack://todo-list/./src/Project.js?\n}");

/***/ },

/***/ "./src/PubSub.js"
/*!***********************!*\
  !*** ./src/PubSub.js ***!
  \***********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   PubSub: () => (/* binding */ PubSub)\n/* harmony export */ });\n// src/PubSub.js\nconst PubSub = {\n    events: {},\n    subscribe(eventName,callback){\n        if(!this.events[eventName]){\n            this.events[eventName] = [];\n        }\n        this.events[eventName].push(callback);\n\n    },\n    publish(eventName,data)\n    {\n        if(this.events[eventName])\n        {\n            this.events[eventName].forEach(callback => callback(data));\n        }\n    }\n}\n\n//# sourceURL=webpack://todo-list/./src/PubSub.js?\n}");

/***/ },

/***/ "./src/Storage.js"
/*!************************!*\
  !*** ./src/Storage.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   StorageModule: () => (/* binding */ StorageModule)\n/* harmony export */ });\n/* harmony import */ var _PubSub_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./PubSub.js */ \"./src/PubSub.js\");\n// src/Storage.js\n\n\nconst StorageModule = {\n    init() {\n        _PubSub_js__WEBPACK_IMPORTED_MODULE_0__.PubSub.subscribe(\"projectsUpdated\", (ProjectsList) => {\n            this.saveToLocalStorage(ProjectsList);\n        });\n    },\n    \n    saveToLocalStorage(Projects) {\n        localStorage.setItem(\"todoProjects\", JSON.stringify(Projects));\n        console.log(\"💾 📦 Storage: Data successfully persisted to localStorage.\");\n    },\n\n    loadFromLocalStorage() {\n        const storedProjects = localStorage.getItem(\"todoProjects\");\n        \n        if (!storedProjects) return []; \n        \n        try {\n            return JSON.parse(storedProjects);\n        } catch (error) {\n            console.error(\"❌ Failed to parse data from LocalStorage:\", error);\n            return [];\n        }\n    }\n};\n\n//# sourceURL=webpack://todo-list/./src/Storage.js?\n}");

/***/ },

/***/ "./src/Todo.js"
/*!*********************!*\
  !*** ./src/Todo.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Todo: () => (/* binding */ Todo)\n/* harmony export */ });\nclass Todo{\n    constructor(title,description,dueDate,priority)\n    {\n        this.id = Date.now().toString();\n        this.title       = title;\n        this.description = description;\n        this.dueDate     = dueDate;\n        this.priority    = priority;\n        this.isComplete  = false;\n    }\n}\n\n//# sourceURL=webpack://todo-list/./src/Todo.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   activeProjectId: () => (/* binding */ activeProjectId),\n/* harmony export */   projects: () => (/* binding */ projects)\n/* harmony export */ });\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\n/* harmony import */ var _Todo_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Todo.js */ \"./src/Todo.js\");\n/* harmony import */ var _Project_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Project.js */ \"./src/Project.js\");\n/* harmony import */ var _PubSub_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./PubSub.js */ \"./src/PubSub.js\");\n/* harmony import */ var _Storage_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Storage.js */ \"./src/Storage.js\");\n/* harmony import */ var _DOMController_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./DOMController.js */ \"./src/DOMController.js\");\n// src/index.js\n\n\n\n\n\n\n\nlet activeProjectId = null;\nlet editTodoId = null; // 💡 Tracks which todo item is currently being edited\nlet projects = [];\n\n_Storage_js__WEBPACK_IMPORTED_MODULE_4__.StorageModule.init();\n\nfunction bootstrapApp() {\n    const rawData = _Storage_js__WEBPACK_IMPORTED_MODULE_4__.StorageModule.loadFromLocalStorage();\n    \n    if (rawData.length > 0) {\n        projects = rawData.map(rawProject => {\n            const project = new _Project_js__WEBPACK_IMPORTED_MODULE_2__.Project(rawProject.name);\n            project.id = rawProject.id;\n            rawProject.Todos.forEach(rawTodo => {\n                const todo = new _Todo_js__WEBPACK_IMPORTED_MODULE_1__.Todo(rawTodo.title, rawTodo.description, rawTodo.dueDate, rawTodo.priority);\n                todo.id = rawTodo.id;\n                todo.isComplete = rawTodo.isComplete;\n                project.addTodo(todo);\n            });\n            return project;\n        });\n        activeProjectId = projects[0].id;\n    } else {\n        const defaultProject = new _Project_js__WEBPACK_IMPORTED_MODULE_2__.Project(\"Main Project\");\n        defaultProject.addTodo(new _Todo_js__WEBPACK_IMPORTED_MODULE_1__.Todo(\"Physics Study\", \"Solve ONEFD textbook exercises\", \"2026-06-15\", \"High\"));\n        projects.push(defaultProject);\n        activeProjectId = defaultProject.id;\n        _PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.publish(\"projectsUpdated\", projects);\n    }\n\n    _DOMController_js__WEBPACK_IMPORTED_MODULE_5__.DOMController.init();\n}\n\nbootstrapApp();\n\n// --- PROJECT ACTIONS ---\n_PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.subscribe(\"ui-addProject\", (projectName) => {\n    const newProject = new _Project_js__WEBPACK_IMPORTED_MODULE_2__.Project(projectName);\n    projects.push(newProject);\n    activeProjectId = newProject.id; \n    _PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.publish(\"projectsUpdated\", projects); \n});\n\n_PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.subscribe(\"ui-deleteProject\", (projectId) => {\n    projects = projects.filter(p => p.id !== projectId);\n    if (activeProjectId === projectId) {\n        activeProjectId = projects.length > 0 ? projects[0].id : null;\n    }\n    _PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.publish(\"projectsUpdated\", projects);\n});\n\n// 💡 New: Rename existing Project title controller core logic\n_PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.subscribe(\"ui-updateProject\", ({ projectId, newName }) => {\n    const project = projects.find(p => p.id === projectId);\n    if (project && newName) {\n        project.name = newName;\n        _PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.publish(\"projectsUpdated\", projects);\n    }\n});\n\n_PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.subscribe(\"ui-selectProject\", (projectId) => {\n    activeProjectId = projectId;\n    _PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.publish(\"projectsUpdated\", projects);\n});\n\n_PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.subscribe(\"projectsUpdated\", () => {\n    _DOMController_js__WEBPACK_IMPORTED_MODULE_5__.DOMController.renderProjects();\n    _DOMController_js__WEBPACK_IMPORTED_MODULE_5__.DOMController.renderTodos();\n});\n\n// --- TODO ACTIONS ---\n// Modified: Handles both structural instantiation AND inline value modifications updating\n_PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.subscribe(\"ui-addTodo\", (todoData) => {\n    const currentProject = projects.find(p => p.id === activeProjectId);\n    if (!currentProject) return;\n\n    if (editTodoId) {\n        // 💡 Mode A: We are in EDIT mode, find existing item and alter details directly\n        const todo = currentProject.Todos.find(t => t.id === editTodoId);\n        if (todo) {\n            todo.title = todoData.title;\n            todo.description = todoData.description;\n            todo.dueDate = todoData.dueDate;\n            todo.priority = todoData.priority;\n        }\n        editTodoId = null; // Clear state pointer back to defaults\n    } else {\n        // Mode B: We are in CREATE mode, build a fresh task entity asset\n        const newTodo = new _Todo_js__WEBPACK_IMPORTED_MODULE_1__.Todo(todoData.title, todoData.description, todoData.dueDate, todoData.priority);\n        currentProject.addTodo(newTodo);\n    }\n    \n    _PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.publish(\"projectsUpdated\", projects);\n});\n\n// 💡 New: Set reference state active to allow UI layer extraction\n_PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.subscribe(\"ui-setEditTodoId\", (todoId) => {\n    editTodoId = todoId;\n});\n\n_PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.subscribe(\"ui-toggleTodoStatus\", (todoId) => {\n    const currentProject = projects.find(p => p.id === activeProjectId);\n    if (currentProject) {\n        currentProject.toggleTodoStatus(todoId); \n        _PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.publish(\"projectsUpdated\", projects); \n    }\n});\n\n_PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.subscribe(\"ui-deleteTodo\", (todoId) => {\n    const currentProject = projects.find(p => p.id === activeProjectId);\n    if (currentProject) {\n        currentProject.deleteTodoById(todoId); \n        _PubSub_js__WEBPACK_IMPORTED_MODULE_3__.PubSub.publish(\"projectsUpdated\", projects); \n    }\n});\n\n\n\n//# sourceURL=webpack://todo-list/./src/index.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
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
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;