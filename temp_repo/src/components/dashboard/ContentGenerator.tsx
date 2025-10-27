import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Sparkles, Copy, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContentGenerator = () => {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("casual");
  const [generatedContent, setGeneratedContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const generateContent = async () => {
    if (!topic) {
      toast({
        title: "Missing Topic",
        description: "Please enter a topic for your post",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      const captions = {
        casual: `Just vibing with ${topic} today! ✨ Who else is obsessed? 💜\n\nDrop a 💯 if you're feeling this!\n\n#${topic.replace(/\s+/g, '')} #InstaDaily #VibesOnly #ContentCreator #SocialMediaTips #InstagramGrowth #DigitalMarketing #CreativeContent #InstaGood #TrendingNow`,
        professional: `Exploring the impact of ${topic} in today's digital landscape. 📊\n\nKey insights and strategies for growth.\n\n#${topic.replace(/\s+/g, '')} #DigitalStrategy #BusinessGrowth #MarketingTips #ProfessionalDevelopment #IndustryInsights #ThoughtLeadership #Innovation #Success #Excellence`,
        witty: `${topic}? More like ${topic.toLowerCase()}-mazing! 😎\n\nYou know what they say: when life gives you ${topic}, make... well, this post! 🎭\n\n#${topic.replace(/\s+/g, '')} #Humor #FunnyContent #Relatable #InstaFun #ContentGold #SocialMediaHumor #Trending #Viral #LOL`,
      };

      setGeneratedContent(captions[tone as keyof typeof captions]);
      setIsGenerating(false);
      
      toast({
        title: "Content Generated! 🎉",
        description: "Your AI-powered caption is ready",
      });
    }, 1500);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent);
    toast({
      title: "Copied!",
      description: "Content copied to clipboard",
    });
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card className="shadow-card border-border bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Generate Content
          </CardTitle>
          <CardDescription>Create engaging captions with AI</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="topic">Post Topic</Label>
            <Input
              id="topic"
              placeholder="e.g., Summer fashion trends"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="bg-background"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tone">Tone</Label>
            <select
              id="tone"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-input bg-background"
            >
              <option value="casual">Casual & Friendly</option>
              <option value="professional">Professional</option>
              <option value="witty">Witty & Fun</option>
            </select>
          </div>

          <Button
            onClick={generateContent}
            disabled={isGenerating}
            className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Caption
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      <Card className="shadow-card border-border bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Generated Content</CardTitle>
          <CardDescription>Your AI-powered Instagram caption</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={generatedContent}
            onChange={(e) => setGeneratedContent(e.target.value)}
            placeholder="Your generated caption will appear here..."
            className="min-h-[300px] bg-background"
          />
          
          {generatedContent && (
            <Button
              onClick={copyToClipboard}
              variant="outline"
              className="w-full"
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy to Clipboard
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ContentGenerator;
