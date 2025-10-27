import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { TrendingUp, Users, Heart, MessageCircle } from "lucide-react";

const stats = [
  {
    title: "Total Followers",
    value: "24.5K",
    change: "+12.5%",
    icon: Users,
    color: "text-purple-500",
  },
  {
    title: "Engagement Rate",
    value: "8.2%",
    change: "+2.1%",
    icon: Heart,
    color: "text-pink-500",
  },
  {
    title: "Avg. Reach",
    value: "18.3K",
    change: "+15.3%",
    icon: TrendingUp,
    color: "text-orange-500",
  },
  {
    title: "Comments",
    value: "1.2K",
    change: "+8.7%",
    icon: MessageCircle,
    color: "text-blue-500",
  },
];

const topPosts = [
  {
    type: "Reel",
    title: "Summer Vibes 2024",
    engagement: "12.4K",
    likes: "8.2K",
    comments: "324",
  },
  {
    type: "Post",
    title: "Behind the Scenes",
    engagement: "9.8K",
    likes: "6.5K",
    comments: "198",
  },
  {
    type: "Carousel",
    title: "Product Launch",
    engagement: "15.2K",
    likes: "11.3K",
    comments: "456",
  },
];

const AnalyticsDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-card border-border bg-card/50 backdrop-blur-sm hover:shadow-glow transition-all">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardDescription>{stat.title}</CardDescription>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-sm text-primary mt-1">
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-card border-border bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Top Performing Posts</CardTitle>
          <CardDescription>Your best content from the last 30 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topPosts.map((post, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-gradient-primary text-primary-foreground">
                      {post.type}
                    </span>
                    <span className="font-medium">{post.title}</span>
                  </div>
                  <div className="flex gap-4 text-sm text-muted-foreground">
                    <span>❤️ {post.likes}</span>
                    <span>💬 {post.comments}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold">{post.engagement}</div>
                  <div className="text-sm text-muted-foreground">Total Engagement</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsDashboard;
