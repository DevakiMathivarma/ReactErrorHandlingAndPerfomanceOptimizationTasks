import React from 'react';

/**
 * Error boundary class component.
 * Props:
 *  - children
 *  - onReset: optional callback invoked when user clicks Reset or Retry
 *  - fallbackTitle: optional string for heading
 */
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
    // place to send logs to a monitoring service
    // console.error('ErrorBoundary caught', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (typeof this.props.onReset === 'function') this.props.onReset();
  };

  render() {
    if (this.state.hasError) {
      const title = this.props.fallbackTitle || 'Something went wrong';
      return (
        <div className="error-boundary-fallback" role="alert" aria-live="polite">
          <h2>{title}</h2>
          <p>
            A problem occurred while loading content. <strong>{this.state.error?.message}</strong>
          </p>

          <div className="fallback-controls">
            <button className="btn primary" onClick={this.handleReset}>
              Retry
            </button>
            <button
              className="btn"
              onClick={() =>
                // attempt: clear boundary and also reload page resources if desired
                window.location.reload()
              }
            >
              Hard Reload
            </button>
          </div>

          <details style={{ marginTop: 12 }}>
            <summary>Debug info</summary>
            <pre style={{ whiteSpace: 'pre-wrap' }}>
              {this.state.errorInfo?.componentStack || String(this.state.error)}
            </pre>
          </details>
        </div>
      );
    }

    return this.props.children;
  }
}
