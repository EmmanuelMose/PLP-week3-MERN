import Card from "../components/Card";
import Button from "../components/Button";

export default function Home() {
  return (
    <div className="space-y-4">
      <Card title="Welcome to Week 3 Project">
        <p>This project demonstrates React Components, Hooks, Tailwind CSS, and API Integration.</p>
        <Button variant="primary" onClick={() => alert("Welcome!")}>Click Me</Button>
      </Card>
    </div>
  );
}
