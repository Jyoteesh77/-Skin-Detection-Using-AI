import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Trash2, Search, Filter } from 'lucide-react';
import { useState } from 'react';

interface HistorySectionProps {
  history: any[];
  onDelete: (id: number) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filterSeverity: string;
  onFilterChange: (severity: string) => void;
}

/**
 * History Section Component
 * Medical Minimalism: Clean history display with search and filter
 */
export default function HistorySection({
  history,
  onDelete,
  searchQuery,
  onSearchChange,
  filterSeverity,
  onFilterChange
}: HistorySectionProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'mild':
        return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200';
      case 'moderate':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200';
      case 'severe':
        return 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-foreground">Analysis History</h2>
        <p className="text-muted-foreground">
          View and manage your previous skin analysis results
        </p>
      </div>

      {/* Search and Filter */}
      <Card className="p-6 bg-card border-2 border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search conditions..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 border-border"
            />
          </div>

          {/* Filter */}
          <Select value={filterSeverity} onValueChange={onFilterChange}>
            <SelectTrigger className="border-border">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severities</SelectItem>
              <SelectItem value="mild">Mild</SelectItem>
              <SelectItem value="moderate">Moderate</SelectItem>
              <SelectItem value="severe">Severe</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* History Grid */}
      {history.length === 0 ? (
        <Card className="p-12 bg-card border-2 border-border text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-foreground">No History Yet</h3>
            <p className="text-muted-foreground">
              Your analysis results will appear here. Start a new analysis to get started!
            </p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((item) => (
            <Card key={item.id} className="overflow-hidden bg-card border-2 border-border hover:shadow-lg transition-shadow">
              {/* Image Thumbnail */}
              <div className="relative h-48 bg-muted overflow-hidden">
                <img
                  src={item.image}
                  alt={item.results.condition}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-white hover:bg-gray-100"
                  >
                    View Report
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">
                {/* Condition */}
                <div>
                  <h3 className="font-bold text-foreground text-lg">
                    {item.results.condition}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(item.timestamp)}
                  </p>
                </div>

                {/* Confidence and Severity */}
                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground font-medium mb-1">
                      Confidence: {item.results.confidence}%
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-cyan-500 to-teal-500 h-full rounded-full"
                        style={{ width: `${item.results.confidence}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Severity Badge */}
                <div className="flex items-center justify-between">
                  <Badge className={getSeverityColor(item.results.severity)}>
                    {item.results.severity.charAt(0).toUpperCase() + item.results.severity.slice(1)}
                  </Badge>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2 border-t border-border">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                  >
                    View
                  </Button>
                  <Button
                    onClick={() => onDelete(item.id)}
                    variant="outline"
                    size="sm"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Results Summary */}
      {history.length > 0 && (
        <Card className="p-6 bg-muted/50 border-2 border-border">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-2xl font-bold text-cyan-600">{history.length}</p>
              <p className="text-sm text-muted-foreground">Total Analyses</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">
                {history.filter(h => h.results.severity === 'mild').length}
              </p>
              <p className="text-sm text-muted-foreground">Mild Cases</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-red-600">
                {history.filter(h => h.results.severity === 'severe').length}
              </p>
              <p className="text-sm text-muted-foreground">Severe Cases</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
