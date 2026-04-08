import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { KBArticle } from '../types';
import { CheckCircle2, XCircle, Edit3, Eye, MoreVertical } from 'lucide-react';

interface AdminViewProps {
  articles: KBArticle[];
}

export default function AdminView({ articles }: AdminViewProps) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Article Management</h3>
          <p className="text-gray-500">Review, edit, and manage your knowledge base articles.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl">Export CSV</Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl">Bulk Actions</Button>
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400">Article</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400">Category</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400">Status</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400">Created</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {articles.map((article) => (
                <tr key={article.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm">{article.title}</span>
                      <span className="text-xs text-gray-400 truncate max-w-xs">{article.problemDescription}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className="rounded-lg font-medium border-gray-200">
                      {article.category}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${article.status === 'published' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      <span className="text-sm capitalize">{article.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(article.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-blue-50 hover:text-blue-600">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-blue-50 hover:text-blue-600">
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-gray-100">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-blue-600 text-white">
          <CardHeader>
            <CardTitle className="text-lg">AI Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold">94%</span>
              <span className="text-sm opacity-80 mb-1">Accuracy</span>
            </div>
            <p className="text-xs mt-4 opacity-70">Based on admin approval rate over the last 30 days.</p>
          </CardContent>
        </Card>
        
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Pending Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold">12</span>
              <span className="text-sm text-gray-500 mb-1">Articles</span>
            </div>
            <Button variant="link" className="p-0 h-auto mt-4 text-blue-600">View Queue →</Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Top Contributor</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                AI
              </div>
              <div>
                <p className="font-semibold">AutoKB Engine</p>
                <p className="text-xs text-gray-500">842 articles generated</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
