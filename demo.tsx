
import { WarpBackground } from "./warp-background";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "./cartao";

export function ExampleComponentDemo() {
  return (
    <WarpBackground>
      <Card className="w-80">
        <CardContent className="flex flex-col gap-2 p-4">
          <CardTitle></CardTitle>
          <CardDescription>
          
          </CardDescription>
        </CardContent>
      </Card>
    </WarpBackground>
  );
}
