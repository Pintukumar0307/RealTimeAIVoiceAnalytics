import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "../components/ui/Button";

export class ErrorBoundary extends React.Component<React.PropsWithChildren, {hasError:boolean}> {
  state={hasError:false};
  static getDerivedStateFromError(){return {hasError:true};}
  render(){if(this.state.hasError)return <div className="flex min-h-screen items-center justify-center p-6"><div className="max-w-md text-center"><AlertTriangle className="mx-auto h-8 w-8 text-[var(--danger)]"/><h1 className="mt-4 text-xl font-semibold">Something went wrong</h1><p className="mt-2 text-sm text-[var(--muted)]">The application hit an unexpected UI error.</p><Button className="mt-5" onClick={()=>window.location.reload()}><RefreshCw className="h-4 w-4"/> Reload</Button></div></div>;return this.props.children;}
}
