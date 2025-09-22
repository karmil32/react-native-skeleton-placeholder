import React from 'react';
import { LayoutRectangle } from 'react-native';
import { RectType } from './types';
type MeasureProps = {
    defaultBackgroundColor?: string;
    onComplete: (container: LayoutRectangle, rects: RectType[]) => void;
};
declare const Measure: ({ children, onComplete, defaultBackgroundColor, }: React.PropsWithChildren<MeasureProps>) => React.JSX.Element;
export default Measure;
//# sourceMappingURL=measure.d.ts.map