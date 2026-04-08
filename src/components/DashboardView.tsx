import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { KBArticle, Conversation } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import { CheckCircle2, Clock, MessageSquare, FileText, TrendingUp } from 'lucide-react';

interface DashboardViewProps {
  articles: KBArticle[];
  conversations: Conversation[];
}

export default function DashboardView({ articles, conversations }: DashboardViewProps) {
  const stats = [
    { label: 'Tickets Processed', value: conversations.length, icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Articles Generated', value: articles.length, icon: FileText, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Avg. Processing Time', value: '1.2s', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Success Rate', value: '98.5%', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  const chartData = [
    { name: 'Mon', tickets: 12, articles: 8 },
    { name: 'Tue', tickets: 19, articles: 12 },
    { name: 'Wed', tickets: 15, articles: 10 },
    { name: 'Thu', tickets: 22, articles: 15 },
    { name: 'Fri', tickets: 30, articles: 20 },
    { name: 'Sat', tickets: 10, articles: 5 },
    { name: 'Sun', tickets: 8, articles: 4 },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                </div>
                <div className={`${stat.bg} p-3 rounded-xl`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Activity Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="tickets" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} />
                <Bar dataKey="articles" fill="#818cf8" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Trending Issues</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { issue: 'Password Reset', count: 45, trend: '+12%' },
                { issue: 'Payment Declined', count: 32, trend: '+5%' },
                { issue: 'API Timeout', count: 28, trend: '-2%' },
                { issue: 'Account Locked', count: 15, trend: '+8%' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="font-medium text-sm">{item.issue}</p>
                    <p className="text-xs text-gray-500">{item.count} occurrences</p>
                  </div>
                  <Badge variant={item.trend.startsWith('+') ? 'default' : 'secondary'} className={item.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-none' : 'bg-gray-100 text-gray-600 border-none'}>
                    {item.trend}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
