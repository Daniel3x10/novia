import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface CardSegmentedProps {
    titleCard: string;
    description: string;
    titleButton: string;
    actionButton: () => void;
    children?: React.ReactNode;
}

export function CardSegmented({titleCard, description, titleButton, actionButton, children}: CardSegmentedProps) {
  return (
    <Card className="w-full max-w-sm flex flex-col mx-auto">
      <CardHeader>
        <CardTitle>{titleCard}</CardTitle>
        <CardDescription>
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        {children}
      </CardContent>
      <CardFooter className="flex-col gap-2 justify-end">
        <Button onClick={actionButton} className="w-full">
          {titleButton}
        </Button>
      </CardFooter>
    </Card>
  )
}
