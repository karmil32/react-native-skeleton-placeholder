"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const Measure = ({ children, onComplete, defaultBackgroundColor, }) => {
    const rects = (0, react_1.useRef)([]);
    const totalElements = (0, react_1.useRef)(0);
    const measuredElements = (0, react_1.useRef)(0);
    const containerRef = (0, react_1.useRef)(null);
    const renderRecursive = react_1.default.useCallback((node, callback, currentIndex = 0) => {
        return react_1.default.Children.map(node, (child) => {
            var _a, _b, _c, _d, _e, _f;
            if (((_a = child.props) === null || _a === void 0 ? void 0 : _a.children) && typeof ((_b = child === null || child === void 0 ? void 0 : child.props) === null || _b === void 0 ? void 0 : _b.children) !== 'string') {
                return react_1.default.cloneElement(child, child.props, renderRecursive(child.props.children, callback, currentIndex + react_1.default.Children.count(node)));
            }
            /**
             * When the element doesn't have children, we can count it as a total element
             * We don't care about parent elements, only the direct children
             */
            totalElements.current = totalElements.current + 1;
            const style = (_d = (_c = child.props) === null || _c === void 0 ? void 0 : _c.style) !== null && _d !== void 0 ? _d : child.props;
            const parentRef = react_1.default.createRef();
            const ref = react_1.default.createRef();
            return (<react_native_1.View ref={parentRef}>
              {react_1.default.cloneElement(child, Object.assign(Object.assign(Object.assign({}, ((_e = child.props) !== null && _e !== void 0 ? _e : {})), { style: Object.assign(Object.assign({}, ((_f = child.props.style) !== null && _f !== void 0 ? _f : {})), { backgroundColor: defaultBackgroundColor, opacity: 0 }) }), (typeof child.props.children === 'string'
                    ? {
                        ref,
                        onTextLayout: (event) => {
                            var _a;
                            /**
                             * Mark this element as measured
                             */
                            measuredElements.current = measuredElements.current + 1;
                            (_a = parentRef.current) === null || _a === void 0 ? void 0 : _a.measure((x, y, w, h, px, py) => {
                                event.nativeEvent.lines.forEach((line) => {
                                    callback(Object.assign({ x: px + line.x, y: py + line.y, width: line.width, height: line.ascender }, (style !== null && style !== void 0 ? style : {})));
                                });
                            });
                        },
                    }
                    : {
                        onLayout: (event) => {
                            var _a;
                            /**
                             * Mark this element as measured
                             */
                            measuredElements.current = measuredElements.current + 1;
                            (_a = parentRef === null || parentRef === void 0 ? void 0 : parentRef.current) === null || _a === void 0 ? void 0 : _a.measure((x, y, w, h, px, py) => {
                                const { width, height } = event.nativeEvent.layout;
                                callback(Object.assign({ x: px, y: py, width,
                                    height }, (style !== null && style !== void 0 ? style : {})));
                            });
                        },
                    })))}
            </react_native_1.View>);
        });
    }, []);
    /**
     * We'll render the children and measure them
     * When all the elements are measured, we'll measure the container
     */
    return (<react_native_1.View ref={containerRef}>
      {renderRecursive(children, (_a) => {
            var _b;
            var { x, y, width, height } = _a, style = __rest(_a, ["x", "y", "width", "height"]);
            rects.current.push(Object.assign({ x, y, width, height }, style));
            if (measuredElements.current === totalElements.current) {
                (_b = containerRef.current) === null || _b === void 0 ? void 0 : _b.measure((containerX, containerY, containerWidth, containerHeight) => {
                    onComplete({
                        x: containerX,
                        y: containerY,
                        width: containerWidth,
                        height: containerHeight,
                    }, rects.current);
                });
            }
        })}
    </react_native_1.View>);
};
exports.default = Measure;
//# sourceMappingURL=measure.js.map