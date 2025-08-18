import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@flowboard/ui';
import { useAuthStore } from '@/stores/auth';

export const DashboardPage: React.FC = () => {
  const { user } = useAuthStore();



  return (
    <div className="min-h-[calc(100vh-100px)] bg-background">
      <main className="w-full py-6 px-8">
        <div className="py-6">
          <Card className="h-96">
            <CardHeader>
              <CardTitle>Welcome to Flowboard!</CardTitle>
              <CardDescription>
                Your authentication is working perfectly. You're logged in as{' '}
                <span className="font-semibold text-foreground">{user?.email}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center h-full">
              <div className="text-center">
                <p className="text-muted-foreground">
                  This is where your kanban boards will appear.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};
