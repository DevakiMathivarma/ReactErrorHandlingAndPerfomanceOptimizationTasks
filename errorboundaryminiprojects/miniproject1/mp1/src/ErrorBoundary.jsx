import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ error, errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (typeof this.props.onReset === "function") this.props.onReset();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-fallback" role="alert" aria-live="polite">
          <h2>{this.props.fallbackTitle || "Something went wrong"}</h2>
          <p>
            We caught an error: <code>{this.state.error?.message}</code>
          </p>
          <div className="fallback-controls">
            <button onClick={this.handleReset} className="btn">
              Reset
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
