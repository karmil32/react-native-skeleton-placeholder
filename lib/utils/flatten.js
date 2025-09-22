"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const flatten = (children, acc = []) => {
    acc = [...acc, ...react_1.default.Children.toArray(children)];
    if (children.props && children.props.children)
        return flatten(children.props.children, acc);
    return acc;
};
exports.default = flatten;
//# sourceMappingURL=flatten.js.map