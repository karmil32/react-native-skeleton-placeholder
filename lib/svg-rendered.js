"use strict";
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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const react_native_svg_1 = require("react-native-svg");
const SvgRenderer = ({ rects, defaultBorderRadius = 0 }) => {
    return (<>
      {rects.map((_a, index) => {
            var { x, y, width, height } = _a, styles = __rest(_a, ["x", "y", "width", "height"]);
            return (<react_native_svg_1.Rect key={index} fillOpacity={1} x={x} y={y} width={width} height={height} rx={Number(styles === null || styles === void 0 ? void 0 : styles.borderRadius) || defaultBorderRadius} fill="white" //  it's important to make the svg mask to work
             stroke={styles === null || styles === void 0 ? void 0 : styles.borderColor} strokeWidth={styles === null || styles === void 0 ? void 0 : styles.borderWidth}/>);
        })}
    </>);
};
exports.default = SvgRenderer;
//# sourceMappingURL=svg-rendered.js.map