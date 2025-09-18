import ErrorBoundary from "./components/ErrorBoundary";
import UserList from "./components/UserList";

export default function App() {
  return (
    <ErrorBoundary>
      <UserList />
    </ErrorBoundary>
  );
}
