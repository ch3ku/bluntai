import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import ContentGenerator from "./dashboard/ContentGenerator";
import AnalyticsDashboard from "./dashboard/AnalyticsDashboard";
import HashtagResearch from "./dashboard/HashtagResearch";
import ScriptWriter from "./dashboard/ScriptWriter";

const Dashboard = () => {
  return (
    <section id="dashboard" className="relative py-24 px-4">
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Your Command Center
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            All your Instagram automation tools in one beautiful interface
          </p>
        </div>

        <Tabs defaultValue="generator" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8 bg-card/80 backdrop-blur-sm border border-primary/20 p-1">
            <TabsTrigger 
              value="generator"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold uppercase tracking-wide"
            >
              Content Generator
            </TabsTrigger>
            <TabsTrigger
              value="script"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold uppercase tracking-wide"
            >
              Script Writer
            </TabsTrigger>
            <TabsTrigger 
              value="analytics"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold uppercase tracking-wide"
            >
              Analytics
            </TabsTrigger>
            <TabsTrigger 
              value="hashtags"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-semibold uppercase tracking-wide"
            >
              Hashtags
            </TabsTrigger>
          </TabsList>

          <TabsContent value="generator" className="animate-fade-in">
            <ContentGenerator />
          </TabsContent>

          <TabsContent value="script" className="animate-fade-in">
            <ScriptWriter />
          </TabsContent>

          <TabsContent value="analytics" className="animate-fade-in">
            <AnalyticsDashboard />
          </TabsContent>

          <TabsContent value="hashtags" className="animate-fade-in">
            <HashtagResearch />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Dashboard;
