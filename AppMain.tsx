import Spline from '../src/next/SplineNext';
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
} from './cartao';
import { ExampleComponentDemo } from './demo';

export default function App() {
  return (
    <main>
      <Spline scene="https://prod.spline.design/fda6CWd4mCteQlHm/scene.splinecode" />
      {/* Exemplo de uso dos componentes do cartao.tsx */}
      <Card>
        <CardContent>
          <CardTitle></CardTitle>
          <CardDescription></CardDescription>
        </CardContent>
        <CardFooter></CardFooter>
      </Card>
      {/* Exemplo de uso do componente demo.tsx */}
      <ExampleComponentDemo />
    </main>
  );
}
