import React from "react";

let webglSupport: boolean | undefined;

// Some browsers have WebGL switched off (e.g. Edge with hardware acceleration
// disabled or a blocklisted GPU), so check once before mounting any scene
export const hasWebGL = () => {
  if (webglSupport === undefined) {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      webglSupport = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webglSupport = false;
    }
  }
  return webglSupport;
};

interface Props {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface State {
  failed: boolean;
}

// Without this, a scene that fails to start unmounts the whole page
export class CanvasBoundary extends React.Component<Props, State> {
  state: State = { failed: !hasWebGL() };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback ?? null : this.props.children;
  }
}
