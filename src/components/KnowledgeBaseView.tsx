import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search, Filter, BookOpen, Tag, Calendar } from 'lucide-react';
import { KBArticle } from '../types';
import ReactMarkdown from 'react-markdown';

interface KnowledgeBaseViewProps {
  articles: KBArticle[];
}

export default function KnowledgeBaseView({ articles }: KnowledgeBaseViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = !selectedCategory || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['Account', 'Payment', 'Technical', 'General'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input 
            placeholder="Search articles or tags..." 
            className="pl-10 bg-white border-gray-200 rounded-xl"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
          <Badge 
            variant={!selectedCategory ? 'default' : 'outline'}
            className="cursor-pointer rounded-lg px-4 py-1.5"
            onClick={() => setSelectedCategory(null)}
          >
            All
          </Badge>
          {categories.map(cat => (
            <Badge 
              key={cat}
              variant={selectedCategory === cat ? 'default' : 'outline'}
              className="cursor-pointer rounded-lg px-4 py-1.5"
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </Badge>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((article) => (
          <Card key={article.id} className="border-none shadow-sm hover:shadow-md transition-all group cursor-pointer overflow-hidden flex flex-col">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start mb-2">
                <Badge className="bg-blue-50 text-blue-600 border-none hover:bg-blue-100">
                  {article.category}
                </Badge>
                <div className="flex items-center text-xs text-gray-400 gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(article.createdAt).toLocaleDateString()}
                </div>
              </div>
              <CardTitle className="text-lg group-hover:text-blue-600 transition-colors line-clamp-2">
                {article.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                {article.problemDescription}
              </p>
              <div className="mt-auto pt-4 flex flex-wrap gap-2">
                {article.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {tag}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-20">
          <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold">No articles found</h3>
          <p className="text-gray-500">Try adjusting your search or category filters.</p>
        </div>
      )}
    </div>
  );
}
