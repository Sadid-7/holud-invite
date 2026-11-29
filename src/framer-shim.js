// Stand-in for Framer's editor-only helpers, so the components run as a normal website.
export const addPropertyControls = () => {}
export const ControlType = new Proxy({}, { get: (_, k) => k })
export const RenderTarget = { current: () => 'PREVIEW', canvas: 'CANVAS', preview: 'PREVIEW' }
export const useIsStaticRenderer = () => false
