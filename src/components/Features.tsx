import { MessageSquare, Calendar, BarChart3, Hash, Lightbulb, Image } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "./ui/card";

const features = [
  {
    icon: MessageSquare,
    title: "AI Caption Generator",
    description: "Generate engaging captions with emojis and hashtags tailored to your brand voice.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Auto-schedule posts at optimal times for maximum engagement and reach.",
    gradient: "from-pink-500 to-orange-500",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Track engagement, reach, and conversions with real-time performance insights.",
    gradient: "from-orange-500 to-yellow-500",
  },
  {
    icon: Hash,
    title: "Hashtag Research",
    description: "Discover trending hashtags and optimize your content for visibility.",
    gradient: "from-purple-500 to-blue-500",
  },
  {
    icon: Lightbulb,
    title: "Content Ideas",
    description: "Get unlimited content suggestions based on trends and your niche.",
    gradient: "from-green-500 to-teal-500",
  },
  {
    icon: Image,
    title: "Visual Prompts",
    description: "Generate detailed image and video briefs for your content creation tools.",
    gradient: "from-pink-500 to-purple-500",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to
            <span className="block bg-gradient-primary bg-clip-text text-transparent">
              Dominate Instagram
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful AI tools designed to save time and skyrocket your social media growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-border hover:shadow-glow transition-all duration-300 hover:-translate-y-1 bg-card animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-4 shadow-card`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
