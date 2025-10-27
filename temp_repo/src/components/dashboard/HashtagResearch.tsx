import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Search, TrendingUp, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const HashtagResearch = () => {
  const [keyword, setKeyword] = useState("");
  const [hashtags, setHashtags] = useState<Array<{ tag: string; posts: string; difficulty: string }>>([]);
  const [isSearching, setIsSearching] = useState(false);
  const { toast } = useToast();

  const searchHashtags = () => {
    if (!keyword) {
      toast({
        title: "Missing Keyword",
        description: "Please enter a keyword to search",
        variant: "destructive",
      });
      return;
    }

    setIsSearching(true);
    
    setTimeout(() => {
      const mockHashtags = [
        { tag: `#${keyword}`, posts: "2.4M", difficulty: "High" },
        { tag: `#${keyword}Daily`, posts: "856K", difficulty: "Medium" },
        { tag: `#${keyword}Life`, posts: "1.2M", difficulty: "Medium" },
        { tag: `#${keyword}Inspo`, posts: "645K", difficulty: "Low" },
        { tag: `#${keyword}Goals`, posts: "923K", difficulty: "Medium" },
        { tag: `#${keyword}Vibes`, posts: "412K", difficulty: "Low" },
        { tag: `#Love${keyword}`, posts: "534K", difficulty: "Low" },
        { tag: `#${keyword}Lover`, posts: "389K", difficulty: "Low" },
        { tag: `#${keyword}Addict`, posts: "267K", difficulty: "Low" },
        { tag: `#${keyword}Community`, posts: "445K", difficulty: "Low" },
      ];
      
      setHashtags(mockHashtags);
      setIsSearching(false);
      
      toast({
        title: "Hashtags Found! 🎯",
        description: `Discovered ${mockHashtags.length} relevant hashtags`,
      });
    }, 1000);
  };

  const copyAllHashtags = () => {
    const allTags = hashtags.map(h => h.tag).join(" ");
    navigator.clipboard.writeText(allTags);
    toast({
      title: "Copied!",
      description: "All hashtags copied to clipboard",
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "High":
        return "bg-destructive/20 text-destructive";
      case "Medium":
        return "bg-accent/20 text-accent";
      case "Low":
        return "bg-primary/20 text-primary";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-card border-border bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="w-5 h-5 text-primary" />
            Hashtag Research
          </CardTitle>
          <CardDescription>Discover trending hashtags for your niche</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Enter keyword (e.g., fitness)"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && searchHashtags()}
              className="bg-background"
            />
            <Button
              onClick={searchHashtags}
              disabled={isSearching}
              className="bg-gradient-primary hover:opacity-90 transition-opacity"
            >
              {isSearching ? "Searching..." : "Search"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {hashtags.length > 0 && (
        <Card className="shadow-card border-border bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recommended Hashtags</CardTitle>
                <CardDescription>Sorted by relevance and competition</CardDescription>
              </div>
              <Button variant="outline" onClick={copyAllHashtags}>
                <Copy className="w-4 h-4 mr-2" />
                Copy All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-3">
              {hashtags.map((hashtag, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span className="font-medium">{hashtag.tag}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{hashtag.posts}</span>
                    <Badge className={getDifficultyColor(hashtag.difficulty)}>
                      {hashtag.difficulty}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default HashtagResearch;
