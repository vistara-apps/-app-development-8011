import React, { useState } from 'react'
import { Play, BarChart3, Settings, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Badge } from '../ui/badge'
import { cn } from '../../lib/utils'

const ScenarioSimulator = ({ onRunSimulation }) => {
  const [scenario, setScenario] = useState({
    name: '',
    variables: [
      { id: 1, name: 'Revenue Growth Rate (%)', value: 15, min: -20, max: 50 },
      { id: 2, name: 'Market Share (%)', value: 25, min: 0, max: 100 },
      { id: 3, name: 'Cost Reduction (%)', value: 10, min: 0, max: 30 },
      { id: 4, name: 'Customer Acquisition Cost ($)', value: 50, min: 10, max: 200 }
    ]
  })
  
  const [results, setResults] = useState(null)
  const [isRunning, setIsRunning] = useState(false)

  const updateVariable = (id, field, value) => {
    setScenario(prev => ({
      ...prev,
      variables: prev.variables.map(v => 
        v.id === id ? { ...v, [field]: Number(value) } : v
      )
    }))
  }

  const runSimulation = async () => {
    setIsRunning(true)
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Mock simulation results
    const mockResults = {
      outcome: 'Positive',
      probability: 0.78,
      projectedRevenue: 2.4,
      projectedProfit: 0.48,
      keyRisks: [
        'Market saturation in Q3',
        'Increased competition',
        'Supply chain disruption'
      ],
      recommendations: [
        'Diversify market channels',
        'Increase R&D investment',
        'Build strategic partnerships'
      ],
      sensitivityAnalysis: {
        'Revenue Growth Rate': { impact: 'High', variance: 0.15 },
        'Market Share': { impact: 'Medium', variance: 0.08 },
        'Cost Reduction': { impact: 'Low', variance: 0.03 }
      }
    }
    
    setResults(mockResults)
    setIsRunning(false)
    onRunSimulation?.(mockResults)
  }

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'High': return 'text-red-500'
      case 'Medium': return 'text-yellow-500'
      case 'Low': return 'text-green-500'
      default: return 'text-muted-foreground'
    }
  }

  const getOutcomeIcon = (outcome) => {
    switch (outcome) {
      case 'Positive': return <TrendingUp className="w-5 h-5 text-green-500" />
      case 'Negative': return <TrendingDown className="w-5 h-5 text-red-500" />
      default: return <Minus className="w-5 h-5 text-yellow-500" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Scenario Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="w-5 h-5" />
            <span>Scenario Configuration</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Scenario Name</label>
            <Input
              value={scenario.name}
              onChange={(e) => setScenario(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter scenario name (e.g., 'Q4 Expansion Plan')"
            />
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium">Variables</h4>
            {scenario.variables.map((variable) => (
              <div key={variable.id} className="space-y-2">
                <label className="text-sm font-medium">{variable.name}</label>
                <div className="flex items-center space-x-4">
                  <Input
                    type="number"
                    value={variable.value}
                    onChange={(e) => updateVariable(variable.id, 'value', e.target.value)}
                    className="w-24"
                  />
                  <div className="flex-1">
                    <input
                      type="range"
                      min={variable.min}
                      max={variable.max}
                      value={variable.value}
                      onChange={(e) => updateVariable(variable.id, 'value', e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {variable.min} - {variable.max}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <Button 
            onClick={runSimulation} 
            disabled={isRunning || !scenario.name}
            className="w-full"
          >
            {isRunning ? (
              <>
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                Running Simulation...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Run Simulation
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Results */}
      {results && (
        <div className="space-y-4">
          {/* Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5" />
                <span>Simulation Results</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    {getOutcomeIcon(results.outcome)}
                  </div>
                  <div className="text-2xl font-bold">{results.outcome}</div>
                  <div className="text-sm text-muted-foreground">Overall Outcome</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">
                    {Math.round(results.probability * 100)}%
                  </div>
                  <div className="text-sm text-muted-foreground">Success Probability</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-500">
                    ${results.projectedRevenue}M
                  </div>
                  <div className="text-sm text-muted-foreground">Projected Revenue</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-500">
                    ${results.projectedProfit}M
                  </div>
                  <div className="text-sm text-muted-foreground">Projected Profit</div>
                </div>
              </div>
              
              {/* Sensitivity Analysis */}
              <div>
                <h4 className="font-medium mb-3">Sensitivity Analysis</h4>
                <div className="space-y-2">
                  {Object.entries(results.sensitivityAnalysis).map(([variable, analysis]) => (
                    <div key={variable} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <span className="font-medium">{variable}</span>
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant="outline" 
                          className={cn("border-current", getImpactColor(analysis.impact))}
                        >
                          {analysis.impact} Impact
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          ±{Math.round(analysis.variance * 100)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Risks and Recommendations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Key Risks</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {results.keyRisks.map((risk, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm">{risk}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {results.recommendations.map((recommendation, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm">{recommendation}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}

export default ScenarioSimulator