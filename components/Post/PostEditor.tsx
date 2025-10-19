import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Mathematics from '@tiptap/extension-mathematics';
import 'katex/dist/katex.min.css';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Bold, Italic, Code, ImageIcon, Sigma, Send, X, Hash, BookOpen } from "lucide-react";
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface PostEditorProps {
  onClose?: () => void;
  isMinimal?: boolean;
}

export const PostEditor = ({ onClose, isMinimal = false }: PostEditorProps) => {
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");

  const editor = useEditor({
    extensions: [
      StarterKit,
      Mathematics.configure({
        katexOptions: {
          throwOnError: false,
        },
      }),
    ],
    content: '',
    editorProps: {
      attributes: {
        'data-placeholder': isMinimal ? 'What\'s your question or insight?' : 'Share your question, insight, or help others with their studies...',
      },
    },
  });

  const subjects = [
    "Mathematics", "Physics", "Computer Science", "Chemistry", 
    "Biology", "Statistics", "Engineering", "Economics"
  ];

  const addMathExpression = () => {
    if (editor) {
      editor.chain().focus().insertContent('$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$').run();
    }
  };

  const addInlineMath = () => {
    if (editor) {
      editor.chain().focus().insertContent('$f(x) = x^2$').run();
    }
  };

  const addTag = (tag: string) => {
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag]);
    }
    setNewTag("");
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  if (isMinimal) {
    return (
      <Card className="bg-learning-post-bg border-learning-border">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src="/placeholder.svg" />
              <AvatarFallback className="bg-learning-accent text-white">AS</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <EditorContent 
                editor={editor} 
                className="min-h-[80px] prose prose-invert max-w-none"
              />
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-2">
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={addInlineMath}
                    className="text-learning-text-secondary hover:text-learning-accent"
                  >
                    <Sigma className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    className="text-learning-text-secondary hover:text-learning-accent"
                  >
                    <ImageIcon className="w-4 h-4" />
                  </Button>
                </div>
                <Button 
                  size="sm" 
                  className="bg-learning-accent hover:bg-learning-accent-hover"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Post
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-learning-post-bg border-learning-border">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src="/placeholder.svg" />
            <AvatarFallback className="bg-learning-accent text-white">AS</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-learning-text-primary">Alex Student</p>
            <p className="text-sm text-learning-text-secondary">Share your knowledge</p>
          </div>
        </div>
        {onClose && (
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex gap-4">
          <Select value={selectedSubject} onValueChange={setSelectedSubject}>
            <SelectTrigger className="w-48 bg-learning-sidebar border-learning-border">
              <SelectValue placeholder="Select subject" />
            </SelectTrigger>
            <SelectContent className="bg-learning-sidebar border-learning-border">
              {subjects.map((subject) => (
                <SelectItem key={subject} value={subject} className="text-learning-text-primary">
                  {subject}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <EditorContent 
          editor={editor} 
          className="min-h-[200px] prose prose-invert max-w-none"
        />

        {/* Editor Toolbar */}
        <div className="flex items-center gap-2 border-t border-learning-border pt-3">
          <Button 
            size="sm" 
            variant="ghost"
            onClick={() => editor?.chain().focus().toggleBold().run()}
            className="text-learning-text-secondary hover:text-learning-accent"
          >
            <Bold className="w-4 h-4" />
          </Button>
          <Button 
            size="sm" 
            variant="ghost"
            onClick={() => editor?.chain().focus().toggleItalic().run()}
            className="text-learning-text-secondary hover:text-learning-accent"
          >
            <Italic className="w-4 h-4" />
          </Button>
          <Button 
            size="sm" 
            variant="ghost"
            onClick={() => editor?.chain().focus().toggleCode().run()}
            className="text-learning-text-secondary hover:text-learning-accent"
          >
            <Code className="w-4 h-4" />
          </Button>
          <div className="w-px h-6 bg-learning-border mx-2" />
          <Button 
            size="sm" 
            variant="ghost" 
            onClick={addMathExpression}
            className="text-learning-text-secondary hover:text-learning-accent"
            title="Add math expression (LaTeX)"
          >
            <Sigma className="w-4 h-4" />
          </Button>
          <Button 
            size="sm" 
            variant="ghost"
            className="text-learning-text-secondary hover:text-learning-accent"
          >
            <ImageIcon className="w-4 h-4" />
          </Button>
        </div>

        {/* Tags */}
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge 
                key={tag} 
                variant="secondary" 
                className="bg-learning-accent/20 text-learning-accent hover:bg-learning-accent/30"
              >
                #{tag}
                <button 
                  onClick={() => removeTag(tag)}
                  className="ml-1 hover:text-red-400"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTag(newTag)}
              placeholder="Add tags (press Enter)"
              className="flex-1 px-3 py-1 bg-learning-sidebar border border-learning-border rounded text-learning-text-primary text-sm placeholder:text-learning-text-secondary focus:outline-none focus:ring-1 focus:ring-learning-accent"
            />
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => addTag(newTag)}
              className="border-learning-accent text-learning-accent hover:bg-learning-accent hover:text-white"
            >
              <Hash className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex justify-between">
        <p className="text-sm text-learning-text-secondary">
          Use $...$ for inline math and $$...$$ for block equations
        </p>
        <Button className="bg-learning-accent hover:bg-learning-accent-hover">
          <Send className="w-4 h-4 mr-2" />
          Share Post
        </Button>
      </CardFooter>
    </Card>
  );
};