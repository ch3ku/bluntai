import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { FileText, Sparkles, Copy, Download } from "lucide-react";
import { useToast } from "../ui/use-toast";

const ScriptWriter = () => {
  const [topic, setTopic] = useState("");
  const [additionalDetails, setAdditionalDetails] = useState("");
  const [generatedScript, setGeneratedScript] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerateScript = async () => {
    if (!topic.trim()) {
      toast({
        title: "Topic Required",
        description: "Please enter a topic for your script",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-script`,
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            topic,
            additionalDetails,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to generate script");
      }

      const data = await response.json();
      setGeneratedScript(data.script);

      toast({
        title: "Script Generated!",
        description: "Your AI-powered script is ready",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate script. Please try again.",
        variant: "destructive",
      });
      console.error("Script generation error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyScript = () => {
    navigator.clipboard.writeText(generatedScript);
    toast({
      title: "Copied!",
      description: "Script copied to clipboard",
    });
  };

  const handleDownloadScript = () => {
    const blob = new Blob([generatedScript], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `script-${topic.slice(0, 30).replace(/\s+/g, "-")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Downloaded!",
      description: "Script saved to your device",
    });
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <Card className="shadow-card border-border bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            AI Script Writer
          </CardTitle>
          <CardDescription>
            Generate engaging scripts powered by AI
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="topic">Script Topic</Label>
            <Input
              id="topic"
              placeholder="e.g., How to grow your Instagram following"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="bg-background/50"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="details">Additional Details (Optional)</Label>
            <Textarea
              id="details"
              placeholder="Add any specific requirements, tone, length, or key points you want to include..."
              value={additionalDetails}
              onChange={(e) => setAdditionalDetails(e.target.value)}
              className="bg-background/50 min-h-[120px]"
            />
          </div>

          <Button
            onClick={handleGenerateScript}
            disabled={isGenerating}
            className="w-full bg-gradient-primary text-primary-foreground font-semibold"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Script
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      <Card className="shadow-card border-border bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Generated Script</span>
            {generatedScript && (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyScript}
                  className="hover:bg-primary/10"
                >
                  <Copy className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDownloadScript}
                  className="hover:bg-primary/10"
                >
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            )}
          </CardTitle>
          <CardDescription>
            Your AI-generated script will appear here
          </CardDescription>
        </CardHeader>
        <CardContent>
          {generatedScript ? (
            <div className="bg-background/50 rounded-lg p-4 min-h-[400px] max-h-[600px] overflow-y-auto">
              <pre className="whitespace-pre-wrap text-sm leading-relaxed">
                {generatedScript}
              </pre>
            </div>
          ) : (
            <div className="bg-muted/30 rounded-lg p-8 min-h-[400px] flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="font-medium">No script generated yet</p>
                <p className="text-sm mt-2">
                  Enter a topic and click Generate Script to get started
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ScriptWriter;
