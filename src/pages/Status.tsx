import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, AlertCircle, Clock } from "lucide-react";

interface Monitor {
  id: number;
  friendly_name: string;
  url: string;
  status: number;
  response_time: number;
}

const Status = () => {
  const [monitors, setMonitors] = useState<Monitor[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiKey, setApiKey] = useState("");

  useEffect(() => {
    // You'll need to add your Uptime Robot API key here
    const UPTIME_ROBOT_API_KEY = ""; // Add your API key
    setApiKey(UPTIME_ROBOT_API_KEY);

    if (UPTIME_ROBOT_API_KEY) {
      fetchMonitors(UPTIME_ROBOT_API_KEY);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchMonitors = async (key: string) => {
    try {
      const response = await fetch("https://api.uptimerobot.com/v2/getMonitors", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          api_key: key,
          format: "json",
        }),
      });

      const data = await response.json();
      if (data.stat === "ok") {
        setMonitors(data.monitors);
      }
    } catch (error) {
      console.error("Error fetching monitors:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusInfo = (status: number) => {
    switch (status) {
      case 2:
        return {
          label: "Operational",
          icon: CheckCircle2,
          variant: "default" as const,
          color: "text-green-500",
        };
      case 9:
        return {
          label: "Down",
          icon: XCircle,
          variant: "destructive" as const,
          color: "text-destructive",
        };
      case 8:
        return {
          label: "Seems Down",
          icon: AlertCircle,
          variant: "secondary" as const,
          color: "text-yellow-500",
        };
      default:
        return {
          label: "Unknown",
          icon: Clock,
          variant: "outline" as const,
          color: "text-muted-foreground",
        };
    }
  };

  const overallStatus = monitors.every((m) => m.status === 2)
    ? "All Systems Operational"
    : monitors.some((m) => m.status === 9)
      ? "Major Outage"
      : "Partial Outage";

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-background/80">
      <Navbar />
      <main className="flex-1 py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
                System Status
              </h1>
              <p className="text-xl text-muted-foreground">
                Real-time status of our services
              </p>
            </div>

            {!apiKey && !loading && (
              <Card className="border-yellow-500/50 bg-yellow-500/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Configuration Required
                  </CardTitle>
                  <CardDescription>
                    To display real-time status, add your Uptime Robot API key in the Status.tsx file.
                    You can get your API key from the Uptime Robot dashboard.
                  </CardDescription>
                </CardHeader>
              </Card>
            )}

            {apiKey && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl flex items-center gap-3">
                      {monitors.every((m) => m.status === 2) ? (
                        <CheckCircle2 className="w-6 h-6 text-green-500" />
                      ) : (
                        <AlertCircle className="w-6 h-6 text-yellow-500" />
                      )}
                      {overallStatus}
                    </CardTitle>
                    <CardDescription>
                      Last updated: {new Date().toLocaleString()}
                    </CardDescription>
                  </CardHeader>
                </Card>

                {loading ? (
                  <Card>
                    <CardContent className="py-8">
                      <div className="flex items-center justify-center">
                        <Clock className="w-6 h-6 animate-spin text-muted-foreground" />
                        <span className="ml-2 text-muted-foreground">Loading status...</span>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {monitors.map((monitor) => {
                      const statusInfo = getStatusInfo(monitor.status);
                      const StatusIcon = statusInfo.icon;

                      return (
                        <Card key={monitor.id}>
                          <CardHeader>
                            <div className="flex items-center justify-between">
                              <div className="space-y-1">
                                <CardTitle className="text-lg flex items-center gap-2">
                                  <StatusIcon className={`w-5 h-5 ${statusInfo.color}`} />
                                  {monitor.friendly_name}
                                </CardTitle>
                                <CardDescription>{monitor.url}</CardDescription>
                              </div>
                              <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                            </div>
                          </CardHeader>
                          {monitor.response_time > 0 && (
                            <CardContent>
                              <p className="text-sm text-muted-foreground">
                                Response time: {monitor.response_time}ms
                              </p>
                            </CardContent>
                          )}
                        </Card>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Status;
