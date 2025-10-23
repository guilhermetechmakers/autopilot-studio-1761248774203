import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, ArrowLeft, Bot } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen bg-primary-bg flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <Card className="card text-center">
          <CardHeader>
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bot className="h-8 w-8 text-accent" />
            </div>
            <CardTitle className="text-4xl font-bold text-text-primary">404</CardTitle>
            <CardDescription className="text-lg">
              Oops! The page you're looking for doesn't exist.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-text-secondary">
              The page you're trying to access might have been moved, deleted, or doesn't exist.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/">
                <Button className="btn-primary">
                  <Home className="h-4 w-4 mr-2" />
                  Go Home
                </Button>
              </Link>
              <Button 
                variant="outline" 
                onClick={() => window.history.back()}
                className="btn-secondary"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Go Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}