import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Target, TrendingUp, BarChart3, Lightbulb, Palette, Database, CheckCircle2, Mail, ArrowRight, Globe, Zap, Users, Award, Sparkles, Rocket, ChartLine } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section with Gradient Background */}
      <section className="relative overflow-hidden bg-gradient-primary py-20 md:py-32">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge className="bg-white/20 hover:bg-white/30 text-white border-white/30 backdrop-blur-sm mb-4">
              <Sparkles className="w-3 h-3 mr-1" /> Digital Marketing Manager
            </Badge>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white mb-4">
              Beckley
            </h1>
            <p className="text-2xl md:text-3xl text-white/90 font-medium">
              Real Estate & Short-Let Growth Specialist
            </p>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              I help real estate and short-let brands drive consistent leads, bookings, and revenue through performance-driven digital marketing across Meta, Google, and TikTok.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <a href="#case-studies">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2 shadow-lg shadow-white/20">
                  <Rocket className="w-5 h-5" /> View Case Studies <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
              <a href="#footer">
                <Button size="lg" variant="outline" className="bg-white/10 text-white hover:bg-white/20 border-white/30 backdrop-blur-sm gap-2">
                  <Mail className="w-5 h-5" /> Contact Me
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="container mx-auto px-4 py-20 md:py-28">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">About Me</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Who I Am</h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full"></div>
          </div>
          <Card className="border-2 border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5">
            <CardContent className="pt-8 space-y-6">
              <p className="text-lg leading-relaxed text-muted-foreground">
                I am a Digital Marketing Manager with over <span className="font-semibold text-foreground">3 years</span> of hands-on experience managing and scaling paid media campaigns across Canada and Nigeria. I specialize in real estate and short-let marketing, with a strong focus on conversion-driven advertising, audience targeting, and full-funnel strategy.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                My strength lies in turning ad spend into measurable business outcomes, not vanity metrics. I approach marketing from a commercial perspective, ensuring every campaign aligns with revenue goals, demand cycles, and long-term brand growth.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Core Expertise Section */}
      <section className="bg-gradient-to-b from-muted/50 to-background py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Expertise</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Core Expertise</h2>
              <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full"></div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Target, title: "Performance & Paid Media Advertising", desc: "Strategic ad campaigns across Meta, Google, and TikTok", color: "bg-blue-600" },
                { icon: TrendingUp, title: "Lead Generation & Conversion Optimization", desc: "Maximizing ROI through data-driven optimization", color: "bg-blue-500" },
                { icon: BarChart3, title: "Funnel & Campaign Strategy", desc: "Full-funnel strategies that drive results", color: "bg-indigo-600" },
                { icon: Palette, title: "Content & Creative Direction", desc: "Compelling creatives that convert", color: "bg-sky-500" },
                { icon: Lightbulb, title: "Design Thinking for Marketing", desc: "User-centric marketing approaches", color: "bg-cyan-500" },
                { icon: Database, title: "Data Analysis & Reporting", desc: "Actionable insights from campaign data", color: "bg-blue-700" },
              ].map((expertise, index) => (
                <Card key={index} className="group hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 border-2 border-transparent hover:border-primary/20 hover:-translate-y-1">
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-xl ${expertise.color} bg-opacity-10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <expertise.icon className={`w-7 h-7 ${expertise.color.replace('bg-', 'text-')}`} />
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{expertise.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{expertise.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tools & Platforms Section */}
      <section className="container mx-auto px-4 py-20 md:py-28">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Tools</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Tools & Platforms</h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full"></div>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {["Meta Ads Manager", "Google Ads Manager", "Google Analytics", "TikTok Ads", "Canva", "Adobe Illustrator"].map((tool, index) => (
              <Badge key={index} variant="secondary" className="text-sm py-3 px-6 text-base font-medium hover:bg-primary/10 hover:text-primary transition-all cursor-default border-2 border-transparent hover:border-primary/20">
                {tool}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="bg-gradient-primary py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm">Case Studies</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Featured Work</h2>
              <div className="w-24 h-1 bg-white mx-auto rounded-full"></div>
            </div>
            <div className="space-y-8">
              {/* Case Study 1 */}
              <Card className="bg-white/10 backdrop-blur-sm border-2 border-white/20 hover:bg-white/15 transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-3xl mb-2 text-white">TempHo</CardTitle>
                      <CardDescription className="text-white/80 text-base">Mid-Term Rentals & Real Estate • Canada</CardDescription>
                    </div>
                    <Badge className="bg-green-500 hover:bg-green-600 text-white border-0 shadow-lg shadow-green-500/30">
                      21% Conversion Rate
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                      <h4 className="font-semibold mb-2 text-white flex items-center gap-2"><Target className="w-5 h-5" /> Objective</h4>
                      <p className="text-white/80">Increase sales, lead volume, and brand awareness for a mid-term rental platform targeting newcomers and international audiences.</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                      <h4 className="font-semibold mb-2 text-white flex items-center gap-2"><BarChart3 className="w-5 h-5" /> Ad Spend</h4>
                      <p className="text-white/80 text-lg font-semibold">~CAD 2,000/month</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-white">Channels Used</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-white/20 text-white hover:bg-white/30 border-white/30">Meta Ads</Badge>
                      <Badge className="bg-white/20 text-white hover:bg-white/30 border-white/30">Google Ads</Badge>
                      <Badge className="bg-white/20 text-white hover:bg-white/30 border-white/30">TikTok Ads</Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-white">Results</h4>
                    <ul className="space-y-2 text-white/90">
                      <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" /> Achieved 21% conversion rate from paid ads</li>
                      <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" /> Consistent lead generation supporting bookings</li>
                      <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" /> Improved brand visibility within target communities</li>
                    </ul>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <h4 className="font-semibold mb-2 text-white">My Role</h4>
                    <p className="text-white/80">Campaign strategy and funnel setup, Paid ads execution and optimization, Performance tracking and reporting</p>
                  </div>
                </CardContent>
              </Card>

              {/* Case Study 2 */}
              <Card className="bg-white/10 backdrop-blur-sm border-2 border-white/20 hover:bg-white/15 transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-3xl mb-2 text-white">Maihomm Global</CardTitle>
                      <CardDescription className="text-white/80 text-base">Real Estate</CardDescription>
                    </div>
                    <Badge className="bg-blue-500 hover:bg-blue-600 text-white border-0 shadow-lg shadow-blue-500/30">
                      Lead Generation
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <h4 className="font-semibold mb-2 text-white flex items-center gap-2"><Target className="w-5 h-5" /> Objective</h4>
                    <p className="text-white/80">Drive leads and conversions while increasing brand visibility in the real estate investment space.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-white">Channels Used</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-white/20 text-white hover:bg-white/30 border-white/30">Meta Ads</Badge>
                      <Badge className="bg-white/20 text-white hover:bg-white/30 border-white/30">Google Ads</Badge>
                      <Badge className="bg-white/20 text-white hover:bg-white/30 border-white/30">TikTok Ads</Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-white">Results</h4>
                    <ul className="space-y-2 text-white/90">
                      <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" /> Generated qualified leads through paid campaigns</li>
                      <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" /> Maintained consistent conversion performance across platforms</li>
                    </ul>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <h4 className="font-semibold mb-2 text-white">My Role</h4>
                    <p className="text-white/80">Marketing strategy development, Ads management and optimization, Reporting and insights</p>
                  </div>
                </CardContent>
              </Card>

              {/* Case Study 3 */}
              <Card className="bg-white/10 backdrop-blur-sm border-2 border-white/20 hover:bg-white/15 transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-3xl mb-2 text-white">Samdenkens</CardTitle>
                      <CardDescription className="text-white/80 text-base">Oil & Gas</CardDescription>
                    </div>
                    <Badge className="bg-purple-500 hover:bg-purple-600 text-white border-0 shadow-lg shadow-purple-500/30">
                      Brand Awareness
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <h4 className="font-semibold mb-2 text-white flex items-center gap-2"><Target className="w-5 h-5" /> Objective</h4>
                    <p className="text-white/80">Support lead generation and brand awareness through digital advertising.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-white">Channels Used</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-white/20 text-white hover:bg-white/30 border-white/30">Meta Ads</Badge>
                      <Badge className="bg-white/20 text-white hover:bg-white/30 border-white/30">Google Ads</Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-white">Results</h4>
                    <ul className="space-y-2 text-white/90">
                      <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" /> Successful lead acquisition through paid media</li>
                      <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" /> Strengthened online visibility for the brand</li>
                    </ul>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <h4 className="font-semibold mb-2 text-white">My Role</h4>
                    <p className="text-white/80">Campaign planning, Ads execution, Performance monitoring and reporting</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How I Work Section */}
      <section className="container mx-auto px-4 py-20 md:py-28">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Process</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">How I Work</h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full"></div>
          </div>
          <div className="space-y-8">
            <Card className="border-2 border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  My Campaign Approach
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  I begin by understanding the business model and revenue flow, not just the product. I research the target audience deeply, identify key pain points, and build campaigns around clear funnels that align messaging, creatives, and user intent with business goals.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  Testing & Scaling Strategy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  I test multiple creatives, audiences, and angles at launch to gather performance signals quickly. Decisions are made based on CTR, CPC, and lead quality. High-performing ads are scaled gradually, while underperforming creatives are paused early to maintain efficiency.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  Handling Low Seasons & Declining Demand
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  During off-peak periods, I shift focus to retargeting, demand capture, and message refinement. I prioritize warm audiences, urgency-driven creatives, and value-focused offers, while using the period to test new angles in preparation for peak seasons.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Results & Credibility Section */}
      <section className="bg-gradient-to-b from-muted/50 to-background py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Results</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Results & Credibility</h2>
              <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { icon: Target, text: "Managed paid campaigns across Meta, Google, and TikTok", color: "text-blue-600" },
                { icon: Award, text: "Achieved up to 21% conversion rates on real estate and rental campaigns", color: "text-blue-500" },
                { icon: Users, text: "Experience across multiple markets and industries", color: "text-indigo-600" },
                { icon: ChartLine, text: "Hands-on ownership of strategy, execution, and reporting", color: "text-sky-600" },
              ].map((item, index) => (
                <Card key={index} className="hover:shadow-xl hover:shadow-primary/10 transition-all border-2 border-transparent hover:border-primary/20">
                  <CardContent className="pt-8">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                        <item.icon className={`w-6 h-6 ${item.color}`} />
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Marketing Section */}
      <section className="container mx-auto px-4 py-20 md:py-28">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Philosophy</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Why Marketing</h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full"></div>
          </div>
          <Card className="border-2 border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/5">
            <CardContent className="pt-8 text-center">
              <Sparkles className="w-12 h-12 text-primary mx-auto mb-6" />
              <p className="text-xl leading-relaxed text-muted-foreground">
                I chose marketing because it combines creativity with measurable business impact. I enjoy building systems that turn attention into action and revenue, and I am driven by strategies that produce clear, trackable results.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Current Opportunities Section */}
      <section className="bg-gradient-primary py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm">Open To</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Current Opportunities</h2>
              <div className="w-24 h-1 bg-white mx-auto rounded-full"></div>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {["Remote Roles", "International Opportunities", "Contract Engagements", "Freelance Projects"].map((opportunity, index) => (
                <Badge key={index} className="bg-white/20 text-white hover:bg-white/30 border-white/30 backdrop-blur-sm text-base py-3 px-6 font-medium hover:scale-105 transition-transform cursor-default">
                  {opportunity}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto px-4 py-20 md:py-28">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Contact</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Let's Work Together</h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-8"></div>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Available upon request. This portfolio reflects real-world experience, practical execution, and a performance-driven approach to digital marketing.
          </p>
          <a href="#footer">
            <Button size="lg" className="bg-gradient-primary text-white hover:opacity-90 gap-2 shadow-lg shadow-primary/30 text-lg px-8 py-6">
              <Mail className="w-5 h-5" /> Get In Touch
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="border-t bg-muted/30 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p className="text-lg mb-2">&copy; 2025 Beckley. Digital Marketing Manager. All rights reserved.</p>
          <a href="mailto:beckleynominee@gmail.com" className="text-primary hover:text-primary/80 transition-colors font-medium">
            beckleynominee@gmail.com
          </a>
        </div>
      </footer>
    </main>
  )
}
