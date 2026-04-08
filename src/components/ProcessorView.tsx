import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Cpu, 
  Send, 
  Loader2, 
  CheckCircle2, 
  Sparkles, 
  FileText, 
  ArrowRight,
  History,
  MessageSquare,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { processConversation } from '../services/geminiService';
import { KBArticle } from '../types';
import ReactMarkdown from 'react-markdown';
import { Separator } from '@/components/ui/separator';

interface ProcessorViewProps {
  onArticleGenerated: (article: KBArticle) => void;
}

export default function ProcessorView({ onArticleGenerated }: ProcessorViewProps) {
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'idle' | 'analyzing' | 'extracting' | 'review'>('idle');
  const [generatedArticle, setGeneratedArticle] = useState<Partial<KBArticle> | null>(null);

  const handleProcess = async () => {
    if (!input.trim()) return;
    
    setIsProcessing(true);
    setStep('analyzing');
    
    // Simulate steps for better UX
    await new Promise(r => setTimeout(r, 1500));
    setStep('extracting');
    
    try {
      const result = await processConversation(input);
      setGeneratedArticle(result);
      setStep('review');
    } catch (error) {
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleApprove = () => {
    if (!generatedArticle) return;
    
    const finalArticle: KBArticle = {
      id: `art-${Date.now()}`,
      title: generatedArticle.title || 'Untitled Article',
      problemDescription: generatedArticle.problemDescription || '',
      rootCause: generatedArticle.rootCause || '',
      solution: generatedArticle.solution || '',
      category: generatedArticle.category as any || 'General',
      tags: generatedArticle.tags || [],
      status: 'published',
      createdAt: new Date().toISOString(),
    };
    
    onArticleGenerated(finalArticle);
    setStep('idle');
    setInput('');
    setGeneratedArticle(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-12rem)]">
      {/* Input Side */}
      <div className="flex flex-col gap-6 h-full">
        <Card className="flex-1 border-none shadow-sm flex flex-col">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              Conversation Input
            </CardTitle>
            <CardDescription>Paste chat logs or email threads to analyze</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col gap-4">
            <Textarea 
              placeholder="Customer: Hello, I have an issue with..." 
              className="flex-1 resize-none bg-gray-50 border-none focus-visible:ring-1 focus-visible:ring-blue-500/20 p-4 font-mono text-sm"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isProcessing}
            />
            <Button 
              className="w-full bg-blue-600 hover:bg-blue-700 h-12 rounded-xl text-white shadow-lg shadow-blue-500/20 gap-2"
              onClick={handleProcess}
              disabled={isProcessing || !input.trim()}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  AI is Processing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Analyze Conversation
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <History className="w-4 h-4 text-gray-500" />
              Recent Extractions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {['Password Reset Issue', 'Billing Discrepancy'].map((item, i) => (
                <div key={i} className="flex items-center justify-between text-xs p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                  <span className="text-gray-600">{item}</span>
                  <span className="text-gray-400">2h ago</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Output Side */}
      <div className="h-full">
        <AnimatePresence mode="wait">
          {step === 'idle' ? (
            <motion.div 
              key="idle"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="h-full flex flex-col items-center justify-center text-center p-8 bg-white rounded-3xl border border-dashed border-gray-200"
            >
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6">
                <Cpu className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Ready to Process</h3>
              <p className="text-gray-500 max-w-xs">
                Upload a conversation on the left to see the AI-generated KB article here.
              </p>
            </motion.div>
          ) : step === 'analyzing' || step === 'extracting' ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="h-full flex flex-col items-center justify-center p-8 bg-white rounded-3xl border border-gray-100"
            >
              <div className="relative mb-8">
                <div className="w-24 h-24 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
                <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">
                {step === 'analyzing' ? 'Analyzing Conversation...' : 'Extracting Knowledge...'}
              </h3>
              <div className="w-full max-w-xs space-y-3">
                <div className={`flex items-center gap-3 text-sm ${step === 'analyzing' ? 'text-blue-600 font-medium' : 'text-emerald-600'}`}>
                  {step === 'analyzing' ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                  Identifying key entities
                </div>
                <div className={`flex items-center gap-3 text-sm ${step === 'extracting' ? 'text-blue-600 font-medium' : 'text-gray-400'}`}>
                  {step === 'extracting' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Clock className="w-4 h-4" />}
                  Structuring solution steps
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <Clock className="w-4 h-4" />
                  Generating tags
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="review"
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="h-full flex flex-col"
            >
              <Card className="flex-1 border-none shadow-xl flex flex-col overflow-hidden">
                <CardHeader className="bg-blue-600 text-white">
                  <div className="flex justify-between items-center">
                    <Badge className="bg-white/20 text-white border-none">{generatedArticle?.category}</Badge>
                    <span className="text-xs opacity-70">Draft Generated</span>
                  </div>
                  <CardTitle className="mt-4 text-2xl">{generatedArticle?.title}</CardTitle>
                </CardHeader>
                <ScrollArea className="flex-1">
                  <CardContent className="p-8 space-y-6">
                    <section>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Problem Description</h4>
                      <p className="text-gray-700 leading-relaxed">{generatedArticle?.problemDescription}</p>
                    </section>
                    <Separator />
                    <section>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Root Cause</h4>
                      <p className="text-gray-700 leading-relaxed">{generatedArticle?.rootCause}</p>
                    </section>
                    <Separator />
                    <section>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Solution</h4>
                      <div className="prose prose-sm max-w-none text-gray-700">
                        <ReactMarkdown>{generatedArticle?.solution}</ReactMarkdown>
                      </div>
                    </section>
                    <div className="flex flex-wrap gap-2 pt-4">
                      {generatedArticle?.tags?.map(tag => (
                        <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-600 border-none">#{tag}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </ScrollArea>
                <div className="p-6 bg-gray-50 border-t border-gray-100 flex gap-3">
                  <Button variant="outline" className="flex-1 rounded-xl" onClick={() => setStep('idle')}>Discard</Button>
                  <Button className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white rounded-xl gap-2" onClick={handleApprove}>
                    Approve & Publish
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
