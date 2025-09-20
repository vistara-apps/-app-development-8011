import React, { useState } from 'react'
import { Bell, Plus, Settings, TrendingUp, AlertTriangle, Info } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Badge } from '../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { formatDate, generateId } from '../lib/utils'

const Alerts = () => {
  const [alerts, setAlerts] = useState([
    {
      id: '1',
      title: 'Competitor Price Reduction Detected',
      type: 'competitive',
      priority: 'high',
      message: 'Main competitor has reduced pricing by 15% on key product lines. Immediate review recommended.',
      source: 'Market Intelligence',
      createdAt: new Date('2024-01-15T10:30:00'),
      read: false,
      confidence: 0.92
    },
    {
      id: '2',
      title: 'Regulatory Change Alert',
      type: 'regulatory',
      priority: 'medium',
      message: 'New data privacy regulations announced for Q3 implementation. Compliance review required.',
      source: 'Regulatory Monitor',
      createdAt: new Date('2024-01-14T15:45:00'),
      read: false,
      confidence: 0.95
    },
    {
      id: '3',
      title: 'Market Opportunity Identified',
      type: 'opportunity',
      priority: 'high',
      message: 'Emerging market segment showing 40% growth rate. Early entry advantage available.',
      source: 'Market Analysis',
      createdAt: new Date('2024-01-13T09:20:00'),
      read: true,
      confidence: 0.87
    }
  ])

  const [alertRules, setAlertRules] = useState([
    {
      id: '1',
      name: 'Competitor Pricing Changes',
      keywords: ['pricing', 'discount', 'promotion'],
      industry: 'Technology',
      frequency: 'Real-time',
      active: true
    },
    {
      id: '2',
      name: 'Regulatory Updates',
      keywords: ['regulation', 'compliance', 'law'],
      industry: 'All',
      frequency: 'Daily',
      active: true
    }
  ])

  const [newRule, setNewRule] = useState({
    name: '',
    keywords: '',
    industry: '',
    frequency: 'Daily'
  })

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'opportunity': return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'competitive': return <AlertTriangle className="w-4 h-4 text-red-500" />
      case 'regulatory': return <Info className="w-4 h-4 text-blue-500" />
      default: return <Bell className="w-4 h-4" />
    }
  }

  const markAsRead = (alertId) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, read: true } : alert
    ))
  }

  const createAlertRule = () => {
    if (!newRule.name || !newRule.keywords) return

    const rule = {
      id: generateId(),
      ...newRule,
      keywords: newRule.keywords.split(',').map(k => k.trim()),
      active: true
    }

    setAlertRules(prev => [rule, ...prev])
    setNewRule({ name: '', keywords: '', industry: '', frequency: 'Daily' })
  }

  const toggleRule = (ruleId) => {
    setAlertRules(prev => prev.map(rule =>
      rule.id === ruleId ? { ...rule, active: !rule.active } : rule
    ))
  }

  const unreadCount = alerts.filter(alert => !alert.read).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Real-time Alerts</h1>
          <p className="text-muted-foreground mt-2">
            Stay informed about critical business events and market changes.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {unreadCount > 0 && (
            <Badge variant="destructive">{unreadCount} unread</Badge>
          )}
        </div>
      </div>

      <Tabs defaultValue="alerts" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="alerts">Active Alerts</TabsTrigger>
          <TabsTrigger value="settings">Alert Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="space-y-6">
          {/* Alert Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{alerts.length}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Unread
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-500">{unreadCount}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  High Priority
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-500">
                  {alerts.filter(a => a.priority === 'high').length}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active Rules
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-500">
                  {alertRules.filter(r => r.active).length}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Alerts List */}
          {alerts.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Bell className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No Alerts</h3>
                <p className="text-muted-foreground">
                  Set up alert rules to start monitoring critical events.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {alerts.map((alert) => (
                <Card 
                  key={alert.id} 
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    !alert.read ? 'bg-primary/5 border-primary/20' : ''
                  }`}
                  onClick={() => markAsRead(alert.id)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        {getTypeIcon(alert.type)}
                        <div className="flex-1">
                          <CardTitle className="text-lg">{alert.title}</CardTitle>
                          <div className="flex items-center space-x-2 mt-1">
                            <div className={`w-2 h-2 rounded-full ${getPriorityColor(alert.priority)}`} />
                            <Badge variant="outline" className="capitalize">
                              {alert.priority} Priority
                            </Badge>
                            <Badge variant="outline">
                              {alert.source}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">
                          {Math.round(alert.confidence * 100)}% confidence
                        </span>
                        {!alert.read && (
                          <div className="w-2 h-2 bg-primary rounded-full" />
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-muted-foreground mb-3">{alert.message}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {formatDate(alert.createdAt)}
                      </span>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          Take Action
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          {/* Create New Rule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Plus className="w-5 h-5" />
                <span>Create Alert Rule</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Rule Name</label>
                  <Input
                    value={newRule.name}
                    onChange={(e) => setNewRule(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., Competitor Activity Monitor"
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium">Industry Focus</label>
                  <Input
                    value={newRule.industry}
                    onChange={(e) => setNewRule(prev => ({ ...prev, industry: e.target.value }))}
                    placeholder="e.g., Technology, Healthcare, All"
                  />
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium">Keywords (comma-separated)</label>
                <Input
                  value={newRule.keywords}
                  onChange={(e) => setNewRule(prev => ({ ...prev, keywords: e.target.value }))}
                  placeholder="e.g., pricing, merger, partnership, regulation"
                />
              </div>
              
              <div className="flex justify-end">
                <Button 
                  onClick={createAlertRule}
                  disabled={!newRule.name || !newRule.keywords}
                >
                  Create Rule
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Existing Rules */}
          <Card>
            <CardHeader>
              <CardTitle>Alert Rules</CardTitle>
            </CardHeader>
            <CardContent>
              {alertRules.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Settings className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No alert rules configured. Create your first rule above.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {alertRules.map((rule) => (
                    <div key={rule.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium">{rule.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          Keywords: {Array.isArray(rule.keywords) ? rule.keywords.join(', ') : rule.keywords}
                        </p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="outline">{rule.industry}</Badge>
                          <Badge variant="outline">{rule.frequency}</Badge>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Badge variant={rule.active ? "default" : "secondary"}>
                          {rule.active ? "Active" : "Inactive"}
                        </Badge>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleRule(rule.id)}
                        >
                          {rule.active ? "Disable" : "Enable"}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default Alerts