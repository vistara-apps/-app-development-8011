import React, { useState } from 'react'
import { Brain, Search, Filter, TrendingUp, Play } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import InsightsList from '../components/Features/InsightsList'
import ScenarioSimulator from '../components/Features/ScenarioSimulator'

const Insights = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [insights] = useState([
    {
      type: 'opportunity',
      text: 'Market expansion into Southeast Asia shows 89% probability of success',
      confidence: 0.89,
      source: 'Market Analysis Report',
      createdAt: new Date('2024-01-15'),
      details: 'Based on demographic trends, regulatory environment, and competitive landscape analysis, entering the Southeast Asian market presents significant growth opportunities with manageable risks.'
    },
    {
      type: 'risk',
      text: 'Supply chain disruption risk elevated due to geopolitical tensions',
      confidence: 0.76,
      source: 'Global Risk Assessment',
      createdAt: new Date('2024-01-14'),
      details: 'Current geopolitical tensions in key supplier regions indicate potential for supply chain disruptions in Q2-Q3. Diversification strategies recommended.'
    },
    {
      type: 'recommendation',
      text: 'Implement customer retention program to reduce churn by 15%',
      confidence: 0.92,
      source: 'Customer Analytics',
      createdAt: new Date('2024-01-13'),
      details: 'Analysis of customer behavior patterns suggests implementing a tiered retention program could significantly reduce churn rates and increase lifetime value.'
    },
    {
      type: 'key_point',
      text: 'Digital transformation initiatives show ROI of 240% over 2 years',
      confidence: 0.85,
      source: 'IT Investment Analysis',
      createdAt: new Date('2024-01-12'),
      details: 'Current digital transformation projects demonstrate strong returns through operational efficiency gains and revenue optimization opportunities.'
    }
  ])

  const filteredInsights = insights.filter(insight =>
    insight.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
    insight.source.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleInsightClick = (insight) => {
    console.log('Analyzing insight:', insight)
    // In a real app, this would open detailed analysis view
  }

  const handleRunSimulation = (results) => {
    console.log('Simulation results:', results)
    // In a real app, this would save simulation results
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Insights & Simulation</h1>
        <p className="text-muted-foreground mt-2">
          AI-powered insights and scenario modeling to inform your strategic decisions.
        </p>
      </div>

      <Tabs defaultValue="insights" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
          <TabsTrigger value="simulation">Scenario Simulation</TabsTrigger>
        </TabsList>

        <TabsContent value="insights" className="space-y-6">
          {/* Insights Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{insights.length}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-500">
                  {insights.filter(i => i.type === 'opportunity').length}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Risks Identified
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-500">
                  {insights.filter(i => i.type === 'risk').length}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Avg. Confidence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {Math.round(insights.reduce((acc, i) => acc + i.confidence, 0) / insights.length * 100)}%
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search insights..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter by Type
            </Button>
          </div>

          {/* Insights List */}
          <InsightsList 
            insights={filteredInsights}
            onInsightClick={handleInsightClick}
          />
        </TabsContent>

        <TabsContent value="simulation" className="space-y-6">
          {/* Simulation Info */}
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Play className="w-5 h-5" />
                <span>Scenario Simulation</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Model different strategic choices and their potential outcomes. Adjust variables to see how changes 
                impact your business metrics and identify the most promising paths forward.
              </p>
            </CardContent>
          </Card>

          {/* Simulator */}
          <ScenarioSimulator onRunSimulation={handleRunSimulation} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default Insights