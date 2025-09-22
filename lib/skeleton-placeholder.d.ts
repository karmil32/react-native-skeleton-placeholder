import React from 'react';
import { View, ViewStyle } from 'react-native';
type SkeletonPlaceholderProps = {
    /**
     * Background color of the skeleton placeholder
     */
    backgroundColor?: string;
    /**
     * Highlight color of the skeleton placeholder
     */
    highlightColor?: string;
    /**
     * Default border radius for each skeleton child
     */
    borderRadius?: number;
    /**
     * Duration of the animation in milliseconds
     */
    animationDuration?: number;
    /**
     * Whether the animation should go back and forth
     */
    animationBackAndForth?: boolean;
    /**
     * Angle of the gradient in degrees
     */
    angle?: number;
};
declare const SkeletonPlaceholder: {
    ({ backgroundColor, highlightColor, borderRadius, animationDuration, animationBackAndForth, angle, children, }: React.PropsWithChildren<SkeletonPlaceholderProps>): React.JSX.Element;
    Item({ children, onLayout, ...style }: SkeletonPlaceholderItemProps): React.CElement<import("react-native").ViewProps, View>;
    View: ({ children, onLayout, ...style }: SkeletonPlaceholderItemProps) => React.CElement<import("react-native").ViewProps, View>;
};
export default SkeletonPlaceholder;
type SkeletonPlaceholderItemProps = {
    children?: React.ReactNode;
} & ViewStyle;
//# sourceMappingURL=skeleton-placeholder.d.ts.map