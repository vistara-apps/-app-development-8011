import React from 'react'
import { Brain, TrendingUp, AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { formatDate } from '../../lib/utils'

const InsightsList = ({ insights = [], onInsightClick }) => {
  const getInsightIcon = (type) => {
    switch (type) {
      case 'opportunity':
        return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'risk':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      case 'recommendation':
        return <CheckCircle className="w-4 h-4 text-blue-500" />
      default:
        return <Brain className="w-4 h-4 text-purple-500" />
    }
  }

  const getConfidenceColor = (score) => {
    if (score >= 0.9) return 'bg-green-500'
    if (score >= 0.7) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  if (insights.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Brain className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">No Insights Yet</h3>
          <p className="text-muted-foreground">
            Upload documents or connect data sources to start generating AI-powered insights.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {insights.map((insight, index) => (
        <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-2">
                {getInsightIcon(insight.type)}
                <CardTitle className="text-lg capitalize">
                  {insight.type.replace('_', ' ')}
                </CardTitle>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <div 
                    className={`w-2 h-2 rounded-full ${getConfidenceColor(insight.confidence)}`}
                  />
                  <span className="text-sm text-muted-foreground">
                    {Math.round(insight.confidence * 100)}%
                  </span>
                </div>
                <Badge variant="outline">
                  {insight.source || 'AI Analysis'}
                </Badge>
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <p className="text-foreground mb-4">{insight.text}</p>
            
            {insight.details && (
              <div className="bg-muted rounded-lg p-3 mb-4">
                <p className="text-sm text-muted-foreground">{insight.details}</p>
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                {insight.createdAt && (
                  <span>Generated {formatDate(insight.createdAt)}</span>
                )}
                {insight.documentId && (
                  <span>From document analysis</span>
                )}
              </div>
              
              <div className="flex items-center space-x-2">
                {insight.sourceUrl && (
                  <Button variant="ghost" size="sm">
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Source
                  </Button>
                )}
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onInsightClick?.(insight)}
                >
                  Analyze
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default InsightsList