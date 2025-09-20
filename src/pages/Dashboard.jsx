import React from 'react'
import { FileText, Brain, Target, TrendingUp, Users, Activity } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'

const Dashboard = ({ onNavigate }) => {
  const stats = [
    {
      title: 'Documents Analyzed',
      value: '47',
      change: '+12%',
      icon: <FileText className="w-4 h-4" />
    },
    {
      title: 'Insights Generated',
      value: '156',
      change: '+23%',
      icon: <Brain className="w-4 h-4" />
    },
    {
      title: 'Frameworks Applied',
      value: '23',
      change: '+8%',
      icon: <Target className="w-4 h-4" />
    },
    {
      title: 'Team Collaborations',
      value: '12',
      change: '+15%',
      icon: <Users className="w-4 h-4" />
    }
  ]

  const recentInsights = [
    {
      title: 'Market Opportunity in Southeast Asia',
      type: 'opportunity',
      confidence: 0.89,
      source: 'Q3 Market Report',
      time: '2 hours ago'
    },
    {
      title: 'Supply Chain Risk Assessment',
      type: 'risk',
      confidence: 0.76,
      source: 'Logistics Analysis',
      time: '4 hours ago'
    },
    {
      title: 'Customer Retention Strategy',
      type: 'recommendation',
      confidence: 0.92,
      source: 'CRM Data Analysis',
      time: '6 hours ago'
    }
  ]

  const recentActivity = [
    {
      action: 'SWOT Analysis completed',
      user: 'Sarah Chen',
      time: '1 hour ago',
      type: 'framework'
    },
    {
      action: 'Market Research document uploaded',
      user: 'Mike Johnson',
      time: '2 hours ago',
      type: 'document'
    },
    {
      action: 'Scenario simulation ran',
      user: 'Alex Rodriguez',
      time: '3 hours ago',
      type: 'simulation'
    }
  ]

  const getInsightTypeColor = (type) => {
    switch (type) {
      case 'opportunity': return 'bg-green-500'
      case 'risk': return 'bg-yellow-500'
      case 'recommendation': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Welcome back! Here's what's happening with your decision-making process.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className="text-muted-foreground">
                {stat.icon}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-green-500 mt-1">
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Insights */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <Brain className="w-5 h-5" />
                <span>Recent Insights</span>
              </CardTitle>
              <Button variant="outline" size="sm" onClick={() => onNavigate('insights')}>
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentInsights.map((insight, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                <div className={`w-3 h-3 rounded-full mt-1 ${getInsightTypeColor(insight.type)}`} />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm">{insight.title}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {Math.round(insight.confidence * 100)}% confidence
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      from {insight.source}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{insight.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Team Activity */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <Activity className="w-5 h-5" />
                <span>Team Activity</span>
              </CardTitle>
              <Button variant="outline" size="sm" onClick={() => onNavigate('teams')}>
                View Teams
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-medium text-primary-foreground">
                    {activity.user.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-medium">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button 
              variant="outline" 
              className="h-20 flex-col space-y-2"
              onClick={() => onNavigate('documents')}
            >
              <FileText className="w-6 h-6" />
              <span>Upload Document</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex-col space-y-2"
              onClick={() => onNavigate('frameworks')}
            >
              <Target className="w-6 h-6" />
              <span>Start Framework</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex-col space-y-2"
              onClick={() => onNavigate('insights')}
            >
              <TrendingUp className="w-6 h-6" />
              <span>Run Simulation</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Dashboard