import React, { useState } from 'react'
import { Target, Plus, Clock, CheckCircle, ArrowRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import { Input } from '../components/ui/input'
import { Textarea } from '../components/ui/textarea'
import FrameworkSelector from '../components/Features/FrameworkSelector'
import { simulateDelay, generateId, formatDate } from '../lib/utils'

const Frameworks = () => {
  const [activeFramework, setActiveFramework] = useState(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [frameworkData, setFrameworkData] = useState({})
  const [applications, setApplications] = useState([
    {
      id: '1',
      frameworkName: 'SWOT Analysis',
      targetSubject: 'Market Expansion Strategy',
      status: 'completed',
      createdAt: new Date('2024-01-14'),
      completedAt: new Date('2024-01-14'),
      data: {
        strengths: ['Strong brand recognition', 'Experienced team'],
        weaknesses: ['Limited market presence', 'High operational costs'],
        opportunities: ['Growing market demand', 'New technology adoption'],
        threats: ['Increased competition', 'Economic uncertainty']
      }
    }
  ])

  const handleFrameworkSelect = (framework) => {
    setActiveFramework(framework)
    setCurrentStep(0)
    setFrameworkData({})
  }

  const handleStepComplete = (stepData) => {
    setFrameworkData(prev => ({
      ...prev,
      [currentStep]: stepData
    }))
    
    if (currentStep < activeFramework.steps.length - 1) {
      setCurrentStep(prev => prev + 1)
    } else {
      // Framework completed
      handleFrameworkComplete()
    }
  }

  const handleFrameworkComplete = async () => {
    const application = {
      id: generateId(),
      frameworkName: activeFramework.name,
      targetSubject: frameworkData.subject || 'Business Analysis',
      status: 'completed',
      createdAt: new Date(),
      completedAt: new Date(),
      data: frameworkData
    }
    
    await simulateDelay(1000)
    setApplications(prev => [application, ...prev])
    setActiveFramework(null)
    setCurrentStep(0)
    setFrameworkData({})
  }

  const handleCreateCustomFramework = (framework) => {
    // In a real app, this would save to a database
    console.log('Custom framework created:', framework)
  }

  const renderFrameworkStep = () => {
    if (!activeFramework) return null

    const step = activeFramework.steps[currentStep]
    
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span>Step {currentStep + 1}: {step}</span>
              </CardTitle>
              <p className="text-muted-foreground mt-1">
                {currentStep + 1} of {activeFramework.steps.length} steps
              </p>
            </div>
            <Badge variant="outline">
              {Math.round(((currentStep + 1) / activeFramework.steps.length) * 100)}% Complete
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {currentStep === 0 && (
            <div>
              <label className="text-sm font-medium">What are you analyzing?</label>
              <Input
                placeholder="e.g., Market expansion into Southeast Asia"
                value={frameworkData.subject || ''}
                onChange={(e) => setFrameworkData(prev => ({ ...prev, subject: e.target.value }))}
              />
            </div>
          )}
          
          <div>
            <label className="text-sm font-medium">{step}</label>
            <Textarea
              placeholder={`Provide details for: ${step}`}
              value={frameworkData[currentStep]?.content || ''}
              onChange={(e) => setFrameworkData(prev => ({
                ...prev,
                [currentStep]: { ...prev[currentStep], content: e.target.value }
              }))}
              className="min-h-[120px]"
            />
          </div>
          
          <div className="flex justify-between">
            <Button 
              variant="outline"
              onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
              disabled={currentStep === 0}
            >
              Previous
            </Button>
            
            <Button
              onClick={() => handleStepComplete(frameworkData[currentStep])}
              disabled={!frameworkData[currentStep]?.content}
            >
              {currentStep === activeFramework.steps.length - 1 ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete Framework
                </>
              ) : (
                <>
                  Next Step
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500'
      case 'in-progress': return 'bg-yellow-500'
      case 'draft': return 'bg-gray-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Decision Frameworks</h1>
        <p className="text-muted-foreground mt-2">
          Apply structured thinking to your business challenges with proven decision-making frameworks.
        </p>
      </div>

      {activeFramework ? (
        <div className="space-y-6">
          {/* Active Framework Header */}
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {activeFramework.icon}
                  <div>
                    <CardTitle>{activeFramework.name}</CardTitle>
                    <p className="text-muted-foreground">{activeFramework.description}</p>
                  </div>
                </div>
                <Button variant="outline" onClick={() => setActiveFramework(null)}>
                  Cancel
                </Button>
              </div>
            </CardHeader>
          </Card>

          {/* Progress Bar */}
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / activeFramework.steps.length) * 100}%` }}
            />
          </div>

          {/* Current Step */}
          {renderFrameworkStep()}
        </div>
      ) : (
        <Tabs defaultValue="select" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="select">Select Framework</TabsTrigger>
            <TabsTrigger value="history">Application History</TabsTrigger>
          </TabsList>

          <TabsContent value="select" className="space-y-6">
            <FrameworkSelector 
              onFrameworkSelect={handleFrameworkSelect}
              onCreateCustom={handleCreateCustomFramework}
            />
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            {applications.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Target className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">No Framework Applications</h3>
                  <p className="text-muted-foreground">
                    Start by selecting and applying a decision framework.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {applications.map((app) => (
                  <Card key={app.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{app.frameworkName}</CardTitle>
                          <p className="text-muted-foreground">{app.targetSubject}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${getStatusColor(app.status)}`} />
                          <Badge variant="outline" className="capitalize">
                            {app.status}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {formatDate(app.createdAt)}
                          </span>
                          {app.completedAt && (
                            <span className="flex items-center">
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Completed {formatDate(app.completedAt)}
                            </span>
                          )}
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                          <Button variant="outline" size="sm">
                            Export
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}

export default Frameworks