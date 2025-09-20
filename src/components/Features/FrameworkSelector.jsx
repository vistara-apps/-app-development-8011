import React, { useState } from 'react'
import { Target, Users, TrendingUp, Shield, Lightbulb, MoreHorizontal } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'

const FrameworkSelector = ({ onFrameworkSelect, onCreateCustom }) => {
  const [selectedFramework, setSelectedFramework] = useState(null)
  const [customFramework, setCustomFramework] = useState({
    name: '',
    description: '',
    steps: ['']
  })

  const frameworks = [
    {
      id: 'swot',
      name: 'SWOT Analysis',
      description: 'Analyze Strengths, Weaknesses, Opportunities, and Threats',
      icon: <Target className="w-6 h-6" />,
      category: 'Strategic Planning',
      timeEstimate: '15-30 min',
      steps: [
        'Identify internal strengths',
        'Analyze internal weaknesses',
        'Explore external opportunities',
        'Assess external threats',
        'Develop strategic recommendations'
      ]
    },
    {
      id: 'pestle',
      name: 'PESTLE Analysis',
      description: 'Political, Economic, Social, Technological, Legal, Environmental factors',
      icon: <Shield className="w-6 h-6" />,
      category: 'Environmental Scanning',
      timeEstimate: '30-45 min',
      steps: [
        'Analyze political factors',
        'Review economic conditions',
        'Examine social trends',
        'Assess technological changes',
        'Consider legal requirements',
        'Evaluate environmental impact'
      ]
    },
    {
      id: 'porter',
      name: "Porter's Five Forces",
      description: 'Competitive strategy analysis framework',
      icon: <TrendingUp className="w-6 h-6" />,
      category: 'Competitive Analysis',
      timeEstimate: '20-40 min',
      steps: [
        'Analyze threat of new entrants',
        'Assess bargaining power of suppliers',
        'Evaluate bargaining power of buyers',
        'Examine threat of substitutes',
        'Analyze competitive rivalry'
      ]
    },
    {
      id: 'stakeholder',
      name: 'Stakeholder Analysis',
      description: 'Map and analyze stakeholder interests and influence',
      icon: <Users className="w-6 h-6" />,
      category: 'Stakeholder Management',
      timeEstimate: '20-30 min',
      steps: [
        'Identify all stakeholders',
        'Map stakeholder influence vs interest',
        'Analyze stakeholder needs',
        'Develop engagement strategies'
      ]
    }
  ]

  const handleFrameworkClick = (framework) => {
    setSelectedFramework(framework)
  }

  const handleStartFramework = () => {
    if (selectedFramework) {
      onFrameworkSelect(selectedFramework)
    }
  }

  const addCustomStep = () => {
    setCustomFramework(prev => ({
      ...prev,
      steps: [...prev.steps, '']
    }))
  }

  const updateCustomStep = (index, value) => {
    setCustomFramework(prev => ({
      ...prev,
      steps: prev.steps.map((step, i) => i === index ? value : step)
    }))
  }

  const removeCustomStep = (index) => {
    setCustomFramework(prev => ({
      ...prev,
      steps: prev.steps.filter((_, i) => i !== index)
    }))
  }

  const handleCreateCustom = () => {
    const framework = {
      ...customFramework,
      id: `custom-${Date.now()}`,
      category: 'Custom',
      icon: <Lightbulb className="w-6 h-6" />,
      steps: customFramework.steps.filter(step => step.trim() !== '')
    }
    onCreateCustom(framework)
    setCustomFramework({ name: '', description: '', steps: [''] })
  }

  return (
    <div className="space-y-6">
      {/* Framework Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {frameworks.map((framework) => (
          <Card 
            key={framework.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedFramework?.id === framework.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => handleFrameworkClick(framework)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    {framework.icon}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{framework.name}</CardTitle>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="outline">{framework.category}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {framework.timeEstimate}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <CardDescription className="mt-2">
                {framework.description}
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Framework Steps:</h4>
                <ul className="space-y-1">
                  {framework.steps.slice(0, 3).map((step, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-center">
                      <span className="w-5 h-5 bg-muted rounded-full flex items-center justify-center text-xs mr-2">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                  {framework.steps.length > 3 && (
                    <li className="text-sm text-muted-foreground">
                      +{framework.steps.length - 3} more steps...
                    </li>
                  )}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button 
          className="flex-1"
          disabled={!selectedFramework}
          onClick={handleStartFramework}
        >
          Start Selected Framework
        </Button>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="flex-1">
              Create Custom Framework
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Custom Framework</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Framework Name</label>
                <Input
                  value={customFramework.name}
                  onChange={(e) => setCustomFramework(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter framework name"
                />
              </div>
              
              <div>
                <label className="text-sm font-medium">Description</label>
                <Textarea
                  value={customFramework.description}
                  onChange={(e) => setCustomFramework(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your framework"
                />
              </div>
              
              <div>
                <label className="text-sm font-medium">Framework Steps</label>
                <div className="space-y-2">
                  {customFramework.steps.map((step, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <span className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-sm">
                        {index + 1}
                      </span>
                      <Input
                        value={step}
                        onChange={(e) => updateCustomStep(index, e.target.value)}
                        placeholder={`Step ${index + 1}`}
                        className="flex-1"
                      />
                      {customFramework.steps.length > 1 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeCustomStep(index)}
                        >
                          Remove
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addCustomStep}
                  className="mt-2"
                >
                  Add Step
                </Button>
              </div>
              
              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline">Cancel</Button>
                <Button 
                  onClick={handleCreateCustom}
                  disabled={!customFramework.name || !customFramework.description}
                >
                  Create Framework
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Selected Framework Preview */}
      {selectedFramework && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              {selectedFramework.icon}
              <span>Selected: {selectedFramework.name}</span>
            </CardTitle>
            <CardDescription>
              This framework will guide you through {selectedFramework.steps.length} structured steps
              to analyze your business situation.
            </CardDescription>
          </CardHeader>
        </Card>
      )}
    </div>
  )
}

export default FrameworkSelector