"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from "date-fns";

interface Activity {
  id: string;
  user: {
    name: string;
    avatar?: string;
    role?: string;
  };
  action: string;
  target?: string;
  timestamp: Date;
}

interface RecentActivitiesProps {
  activities: Activity[];
  title?: string;
  description?: string;
  className?: string;
  limit?: number;
}

export function RecentActivities({
  activities,
  title = "Recent Activities",
  description = "Latest actions in your institution",
  className = "",
  limit = 5,
}: RecentActivitiesProps) {
  const limitedActivities = activities.slice(0, limit);

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-5">
          {limitedActivities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-4">
              <Avatar>
                <AvatarImage src={activity.user.avatar} alt={activity.user.name} />
                <AvatarFallback>
                  {activity.user.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">
                  <span className="font-semibold">{activity.user.name}</span>{" "}
                  {activity.action}
                  {activity.target && (
                    <span className="font-medium"> {activity.target}</span>
                  )}
                </p>
                {activity.user.role && (
                  <p className="text-xs text-muted-foreground">{activity.user.role}</p>
                )}
                <p className="text-xs text-muted-foreground">
                  {format(activity.timestamp, "PPp")}
                </p>
              </div>
            </div>
          ))}
          
          {activities.length === 0 && (
            <div className="text-center py-6 text-sm text-muted-foreground">
              No recent activities
            </div>
          )}
          
          {activities.length > limit && (
            <div className="text-center pt-2">
              <a 
                href="#" 
                className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
              >
                View all activities
              </a>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
