import { Component, type ErrorInfo, type ReactNode } from 'react';

type ErrorBoundaryProps = { title: string; children: ReactNode };
type ErrorBoundaryState = { hasError: boolean };
import * as S from './styled';
import { Button, Typography } from '~components';

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ErrorBoundary caught an error', {
      name: error.name,
      message: error.message,
      stack: error.stack,
      componentStack: info.componentStack,
    });
  }

  handleReset = (): void => {
    this.setState({ hasError: false });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <S.ErrorBoundaryWrap role="alert">
          <Typography as="h2" view="heading-md">
            {this.props.title}
          </Typography>
          <Button onClick={this.handleReset} text="Try again" type="button" colorVariant="ACCENT" />
          <Typography as="p" view="body-md">
            An unexpected error occurred.
          </Typography>
        </S.ErrorBoundaryWrap>
      );
    }
    return this.props.children;
  }
}
