import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Calendar, Clock, Image as ImageIcon } from "lucide-react";
import { Badge } from "../ui/badge";

const scheduledPosts = [
  {
    date: "Mon, Jan 15",
    time: "10:00 AM",
    type: "Reel",
    title: "Morning Motivation",
    status: "scheduled",
  },
  {
    date: "Mon, Jan 15",
    time: "3:00 PM",
    type: "Post",
    title: "Product Showcase",
    status: "scheduled",
  },
  {
    date: "Tue, Jan 16",
    time: "11:00 AM",
    type: "Carousel",
    title: "Tutorial Series #3",
    status: "scheduled",
  },
  {
    date: "Wed, Jan 17",
    time: "2:00 PM",
    type: "Reel",
    title: "Behind The Scenes",
    status: "scheduled",
  },
  {
    date: "Thu, Jan 18",
    time: "9:00 AM",
    type: "Post",
    title: "Customer Testimonial",
    status: "scheduled",
  },
  {
    date: "Fri, Jan 19",
    time: "4:00 PM",
    type: "Reel",
    title: "Weekend Vibes",
    status: "scheduled",
  },
];

const ContentCalendar = () => {
  return (
    <div className="space-y-6">
      <Card className="shadow-card border-border bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Content Calendar
          </CardTitle>
          <CardDescription>Your upcoming scheduled posts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {scheduledPosts.map((post, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors border border-border/50"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center">
                    <ImageIcon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="font-medium mb-1">{post.title}</div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.time}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                    {post.type}
                  </Badge>
                  <Badge className="bg-accent/20 text-accent">
                    Scheduled
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="shadow-card border-border bg-card/50 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardDescription>This Week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12</div>
            <p className="text-sm text-muted-foreground mt-1">Posts Scheduled</p>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border bg-card/50 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardDescription>Best Time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">10 AM</div>
            <p className="text-sm text-muted-foreground mt-1">Optimal Posting</p>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border bg-card/50 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardDescription>Avg. Engagement</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8.5%</div>
            <p className="text-sm text-muted-foreground mt-1">+2.3% This Month</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ContentCalendar;
