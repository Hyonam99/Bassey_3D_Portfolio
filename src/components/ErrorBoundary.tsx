import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

interface Props {
	fallback: ReactNode;
	children: ReactNode;
}

interface State {
	failed: boolean;
}

// Keeps one failed part (for example a lazy chunk that could not load) from
// blanking the whole page.
class ErrorBoundary extends Component<Props, State> {
	state: State = { failed: false };

	static getDerivedStateFromError(): State {
		return { failed: true };
	}

	componentDidCatch(error: Error, info: ErrorInfo) {
		console.error(error, info.componentStack);
	}

	render() {
		return this.state.failed ? this.props.fallback : this.props.children;
	}
}

export default ErrorBoundary;
