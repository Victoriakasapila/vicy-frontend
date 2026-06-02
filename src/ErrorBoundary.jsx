import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="app-error" role="alert">
          <p>Something went wrong rendering the portfolio.</p>
          <p style={{ marginTop: "1rem", fontSize: "0.95rem", opacity: 0.9 }}>
            {this.state.error.message}
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
