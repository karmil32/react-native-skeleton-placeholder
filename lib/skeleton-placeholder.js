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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const react_native_reanimated_1 = __importStar(require("react-native-reanimated"));
const react_native_svg_1 = require("react-native-svg");
const measure_1 = __importDefault(require("./measure"));
const svg_rendered_1 = __importDefault(require("./svg-rendered"));
const flatten_1 = __importDefault(require("./utils/flatten"));
const AnimatedLinearGradient = react_native_reanimated_1.default.createAnimatedComponent(react_native_svg_1.LinearGradient);
const SkeletonPlaceholder = ({ backgroundColor = '#c0c0c0', highlightColor = '#F2F8FC', borderRadius = 0, animationDuration = 1500, animationBackAndForth = false, angle = 0, children, }) => {
    const [content, setContent] = (0, react_1.useState)({
        container: undefined,
        rects: [],
    });
    const x1 = (0, react_native_reanimated_1.useSharedValue)(-200);
    const x2 = (0, react_native_reanimated_1.useSharedValue)(-100);
    react_1.default.useEffect(() => {
        x1.value = (0, react_native_reanimated_1.withRepeat)((0, react_native_reanimated_1.withTiming)(100, { duration: animationDuration }), -1, animationBackAndForth);
        x2.value = (0, react_native_reanimated_1.withRepeat)((0, react_native_reanimated_1.withTiming)(200, { duration: animationDuration }), -1, animationBackAndForth);
    }, [x1, x2, animationDuration, animationBackAndForth]);
    const animatedProps = (0, react_native_reanimated_1.useAnimatedProps)(() => ({
        x1: `${x1.value}%`,
        x2: `${x2.value}%`,
    }));
    const flattenedChildren = (0, flatten_1.default)(children);
    const childrenStyles = flattenedChildren.map((child) => { var _a; return (_a = child.props) === null || _a === void 0 ? void 0 : _a.style; });
    /**
     * TODO: find a better way to handle this;
     * We need to know when the children styles change to recalculate the content
     */
    const hash = JSON.stringify(childrenStyles);
    react_1.default.useEffect(() => {
        return () => {
            setContent({ container: undefined, rects: [] });
        };
    }, [hash]);
    const Render = react_1.default.useCallback(() => {
        var _a, _b, _c, _d;
        if (!content.container) {
            return (<measure_1.default defaultBackgroundColor={backgroundColor} onComplete={(container, rects) => {
                    setContent({ container, rects });
                }}>
          {children}
        </measure_1.default>);
        }
        return (<react_native_svg_1.Svg width={(_a = content.container) === null || _a === void 0 ? void 0 : _a.width} height={(_b = content.container) === null || _b === void 0 ? void 0 : _b.height}>
        <react_native_svg_1.Defs>
          <AnimatedLinearGradient id="grad" gradientTransform={angle ? `rotate(${angle})` : undefined} animatedProps={animatedProps}>
            <react_native_svg_1.Stop offset="0%" stopColor={backgroundColor}/>
            <react_native_svg_1.Stop offset="50%" stopColor={highlightColor}/>
            <react_native_svg_1.Stop offset="100%" stopColor={backgroundColor}/>
          </AnimatedLinearGradient>
          <react_native_svg_1.Mask id="shapeMask">
            <svg_rendered_1.default defaultBorderRadius={borderRadius} rects={content.rects}/>
          </react_native_svg_1.Mask>
        </react_native_svg_1.Defs>
        <react_native_svg_1.Rect x="0" y="0" width={(_c = content.container) === null || _c === void 0 ? void 0 : _c.width} height={(_d = content.container) === null || _d === void 0 ? void 0 : _d.height} fill="url(#grad)" mask="url(#shapeMask)"/>
      </react_native_svg_1.Svg>);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        content.container,
        animatedProps,
        angle,
        backgroundColor,
        highlightColor,
        borderRadius,
        content.rects,
    ]);
    return <Render />;
};
exports.default = SkeletonPlaceholder;
// @ts-ignore
SkeletonPlaceholder.Item = (_a) => {
    var { children, onLayout } = _a, style = __rest(_a, ["children", "onLayout"]);
    // on layout is important for the measure component
    return react_1.default.createElement(react_native_1.View, { style, onLayout }, children);
};
SkeletonPlaceholder.View = SkeletonPlaceholder.Item;
//# sourceMappingURL=skeleton-placeholder.js.map