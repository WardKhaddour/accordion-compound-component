export type Children<T> = React.ReactNode | ((props: T) => React.ReactNode);

export const renderChildren = <T>(children: Children<T>, props: T) => {
  if (typeof children === 'function')
    return {
      element: children(props),
      isRenderProp: true,
    };
  return {
    element: children,
    isRenderProp: false,
  };
};
